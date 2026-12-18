
const express = require("express");
const multer = require("multer");
const pdfParse = require("pdf-parse");
const mammoth = require("mammoth");

const router = express.Router();

const MAX_QUESTIONS = 6;
const MAX_FILE_SIZE = 8 * 1024 * 1024;

const OLLAMA_URL =
  process.env.OLLAMA_URL || "http://127.0.0.1:11434/api/generate";
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || "llama3.2";

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_FILE_SIZE },
});

function getToken(req) {
  const header = req.headers.authorization || "";
  return header.startsWith("Bearer ") ? header.slice(7) : null;
}

async function verifySupabaseUser(req) {
  const token = getToken(req);

  if (!token) throw new Error("Please sign in first.");

  const supabaseUrl = process.env.SUPABASE_URL;
  const anonKey = process.env.SUPABASE_ANON_KEY;

  if (!supabaseUrl || !anonKey) {
    throw new Error("Backend Supabase environment variables are missing.");
  }

  const response = await fetch(`${supabaseUrl}/auth/v1/user`, {
    headers: {
      apikey: anonKey,
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Your login session is invalid or expired.");
  }

  return response.json();
}

async function extractResumeText(file) {
  const name = file.originalname.toLowerCase();

  if (name.endsWith(".pdf")) {
    const parsed = await pdfParse(file.buffer);
    return parsed.text || "";
  }

  if (name.endsWith(".docx")) {
    const parsed = await mammoth.extractRawText({ buffer: file.buffer });
    return parsed.value || "";
  }

  throw new Error("Please upload a PDF or DOCX resume.");
}

function cleanResumeText(value) {
  return String(value || "")
    .replace(/\r/g, "")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function parseAIJson(raw) {
  if (!raw) throw new Error("Ollama returned an empty response.");

  let text = String(raw)
    .trim()
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  const firstBrace = text.indexOf("{");
  const lastBrace = text.lastIndexOf("}");

  if (firstBrace >= 0 && lastBrace > firstBrace) {
    text = text.slice(firstBrace, lastBrace + 1);
  }

  try {
    return JSON.parse(text);
  } catch {
    throw new Error("Ollama did not return valid JSON.");
  }
}

async function askOllama(prompt, temperature = 0.75) {
  const response = await fetch(OLLAMA_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: OLLAMA_MODEL,
      prompt,
      stream: false,
      format: "json",
      options: {
        temperature,
        top_p: 0.9,
      },
    }),
  });

  if (!response.ok) {
    const details = await response.text().catch(() => "");
    throw new Error(
      `Ollama request failed (${response.status}). Make sure Ollama is running and ${OLLAMA_MODEL} is installed. ${details.slice(0, 250)}`
    );
  }

  const data = await response.json();
  return parseAIJson(data.response);
}

function validateQuestions(data) {
  const raw = Array.isArray(data) ? data : data.questions;

  if (!Array.isArray(raw)) {
    throw new Error("AI did not return a questions array.");
  }

  const questions = raw
    .map((item) => {
      if (typeof item === "string") return item;
      return item?.question;
    })
    .map((item) => String(item || "").trim())
    .filter(Boolean);

  if (questions.length !== MAX_QUESTIONS) {
    throw new Error(
      `AI generated ${questions.length} questions instead of exactly six. Please retry.`
    );
  }

  if (new Set(questions.map((q) => q.toLowerCase())).size !== MAX_QUESTIONS) {
    throw new Error("AI generated duplicate questions. Please retry.");
  }

  return questions;
}

function clampScore(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return 0;
  return Math.max(0, Math.min(100, Math.round(number)));
}

/*
 * POST /api/resume-interview/start
 * Every request generates a new six-question interview.
 * Four questions are resume-specific and two are HR questions.
 */
router.post("/start", upload.single("resume"), async (req, res) => {
  try {
    await verifySupabaseUser(req);

    if (!req.file) {
      return res.status(400).json({ error: "Please select your resume file." });
    }

    const fileName = req.file.originalname.toLowerCase();

    if (!fileName.endsWith(".pdf") && !fileName.endsWith(".docx")) {
      return res.status(400).json({
        error: "Only PDF and DOCX resumes are supported.",
      });
    }

    const resumeText = cleanResumeText(await extractResumeText(req.file));

    if (resumeText.length < 100) {
      return res.status(400).json({
        error:
          "Could not extract enough text from this resume. Please use a text-based PDF or DOCX.",
      });
    }

    // A new generation ID and current timestamp are supplied on every request.
    // This discourages Ollama from repeating a previous question set.
    const generationId = `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;

    const questionData = await askOllama(
      `
You are an experienced technical and HR interviewer.

Create a NEW interview question set for this interview session.

SESSION GENERATION ID: ${generationId}
SESSION DATE: ${new Date().toISOString()}

The candidate has uploaded the following resume:
${resumeText.slice(0, 18000)}

Generate exactly SIX distinct questions in this exact order:

QUESTIONS 1-4: RESUME-BASED
- Ground each question in actual information in the resume.
- Explore projects, technical skills, decisions, problem-solving, responsibilities or claimed contributions.
- Ask about different parts of the resume.
- Do not invent employers, projects, tools or experience.
- Do not repeat the same subject in multiple questions.

QUESTIONS 5-6: HR / BEHAVIOURAL
- Ask two different HR interview questions.
- Select realistic questions about teamwork, handling disagreement, strengths, weaknesses, adaptability, motivation, career goals or handling pressure.
- Make them suitable for a fresher or entry-level candidate.
- Avoid asking the same HR question in both slots.
- Do not assume personal experiences that are not in the resume. Ask the candidate to describe their own experience.

IMPORTANT:
- Generate fresh wording and a fresh selection of topics for this session.
- Do not reuse a memorised standard list.
- Each question must contain only one clear question.
- Questions must be suitable for spoken answers.
- Do not include answers, scoring or feedback.
- Return exactly six questions.
- Do not include numbering in the question text.

Return ONLY valid JSON:
{
  "questions": [
    "Resume question 1",
    "Resume question 2",
    "Resume question 3",
    "Resume question 4",
    "HR question 1",
    "HR question 2"
  ]
}
`,
      0.85
    );

    const questions = validateQuestions(questionData);

    return res.json({
      generationId,
      resumeName: req.file.originalname,
      resumeText,
      questions,
      questionTypes: [
        "resume",
        "resume",
        "resume",
        "resume",
        "hr",
        "hr",
      ],
    });
  } catch (error) {
    console.error("Resume interview start error:", error);

    return res.status(500).json({
      error: error.message || "Could not analyse resume and generate questions.",
    });
  }
});

/*
 * POST /api/resume-interview/report
 * The only full evaluation happens after all six answers.
 */
router.post("/report", async (req, res) => {
  try {
    await verifySupabaseUser(req);

    const { resumeText, questions, answers } = req.body || {};

    if (!String(resumeText || "").trim()) {
      return res.status(400).json({ error: "Resume text is required." });
    }

    if (!Array.isArray(questions) || questions.length !== MAX_QUESTIONS) {
      return res.status(400).json({
        error: "Exactly six interview questions are required.",
      });
    }

    if (!Array.isArray(answers) || answers.length !== MAX_QUESTIONS) {
      return res.status(400).json({
        error: "All six answers must be submitted before final analysis.",
      });
    }

    const interviewEvidence = answers.map((item, index) => ({
      questionNumber: index + 1,
      question: item.question || questions[index],
      questionType: index < 4 ? "resume" : "hr",
      rawTranscript: item.transcript ?? item.answer ?? "",
      interimTranscriptAtSubmission: item.interimTranscriptAtSubmission || "",
      elapsedSeconds: Number(item.elapsedSeconds) || 0,
      completionReason: item.completionReason || "unknown",
      speechSegments: Array.isArray(item.speechSegments)
        ? item.speechSegments
        : [],
    }));

    const analysis = await askOllama(
      `
You are a rigorous but constructive technical interviewer, HR interviewer and communication coach.

Evaluate the COMPLETE six-question interview in ONE combined analysis.

CANDIDATE RESUME:
${String(resumeText).slice(0, 18000)}

ALL SIX QUESTIONS:
${JSON.stringify(questions)}

RAW INTERVIEW EVIDENCE:
${JSON.stringify(interviewEvidence)}

EVALUATION RULES:
- Analyse all six answers together.
- Questions 1-4 are resume-based technical/project questions.
- Questions 5-6 are HR/behavioural questions.
- Evaluate technical correctness, relevance and understanding for questions 1-4.
- Evaluate relevance, structure, examples and communication for questions 5-6.
- Do not invent evidence or give credit for information not spoken.
- Consider filler words, repetitions and hesitations visible in the transcript.
- Use speechSegments and gapBeforeMs only as approximate recognition-event timing evidence.
- Do not claim exact acoustic pause detection.
- Discuss fillers and pauses constructively.
- Do not treat a single filler as proof of poor confidence.
- Confidence indicators must be cautious observations from available speech evidence.
- Do not diagnose the candidate or infer personality.
- If an answer is empty, mark it Not answered.
- Give individual feedback for all six questions.
- Scores must be integers from 0 to 100.
- Keep feedback specific and useful.

Return ONLY valid JSON in this exact structure:
{
  "overallScore": 0,
  "correctness": 0,
  "conceptUnderstanding": 0,
  "clarity": 0,
  "communication": 0,
  "confidenceIndicators": 0,
  "summary": "Overall assessment of the complete interview",
  "strengths": [],
  "areasToImprove": [],
  "recommendedTopics": [],
  "questionFeedback": [
    {
      "question": "Question 1",
      "verdict": "Correct / Partially correct / Incorrect / Not answered",
      "score": 0,
      "feedback": "Specific feedback",
      "whatWasGood": [],
      "missingOrIncorrect": []
    }
  ]
}

questionFeedback MUST contain exactly six entries in question order.
`,
      0.25
    );

    if (
      !Array.isArray(analysis.questionFeedback) ||
      analysis.questionFeedback.length !== MAX_QUESTIONS
    ) {
      throw new Error(
        "AI final report did not contain feedback for all six questions. Please retry."
      );
    }

    const report = {
      overallScore: clampScore(analysis.overallScore),
      correctness: clampScore(analysis.correctness),
      conceptUnderstanding: clampScore(analysis.conceptUnderstanding),
      clarity: clampScore(analysis.clarity),
      communication: clampScore(analysis.communication),
      confidenceIndicators: clampScore(analysis.confidenceIndicators),
      summary: String(analysis.summary || ""),
      strengths: Array.isArray(analysis.strengths) ? analysis.strengths : [],
      areasToImprove: Array.isArray(analysis.areasToImprove)
        ? analysis.areasToImprove
        : [],
      recommendedTopics: Array.isArray(analysis.recommendedTopics)
        ? analysis.recommendedTopics
        : [],
      questionFeedback: analysis.questionFeedback.map((item, index) => ({
        question: String(item.question || questions[index]),
        verdict: String(item.verdict || "Not assessed"),
        score: clampScore(item.score),
        feedback: String(item.feedback || ""),
        whatWasGood: Array.isArray(item.whatWasGood) ? item.whatWasGood : [],
        missingOrIncorrect: Array.isArray(item.missingOrIncorrect)
          ? item.missingOrIncorrect
          : [],
      })),
    };

    return res.json(report);
  } catch (error) {
    console.error("Resume interview final report error:", error);

    return res.status(500).json({
      error: error.message || "Could not generate the final interview report.",
    });
  }
});

module.exports = router;
