const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");

router.post("/evaluate", auth, async (req, res) => {
  const { code, transcript, codeLanguage } = req.body;

  const prompt = `
You are an expert technical interviewer. Analyze the candidate's interview session:
Language: ${codeLanguage}
Code Written:
${code}

Transcript Spoken:
${transcript}

Provide JSON feedback with structure:
{
  "codingScore": 85,
  "communicationScore": 80,
  "summary": "Clear communication with well-structured JavaScript solution.",
  "strengths": ["Clean function definition", "Good verbal explanation of steps"],
  "improvements": ["Reduce filler words", "Mention time complexity explicitly"]
}
`;

  try {
    const response = await fetch("http://127.0.0.1:11434/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "llama3.2",
        prompt: prompt,
        stream: false,
        format: "json",
      }),
    });

    const data = await response.json();
    const result = JSON.parse(data.response);
    res.json(result);
  } catch (err) {
    console.error("Local Ollama Error:", err);
    res.status(500).json({ error: "Failed to generate evaluation from local AI model." });
  }
});

module.exports = router;