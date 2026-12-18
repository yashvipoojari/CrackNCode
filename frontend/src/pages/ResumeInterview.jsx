
import React, { useEffect, useRef, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { supabase } from "../supabase";
import ScreenShare from "../components/ScreenShare";
import { recordDashboardActivity } from "../utils/dashboardActivity";

import "../styles/ResumeInterview.css";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";
const MAX_QUESTIONS = 6;
const ANSWER_SECONDS = 120;

function getScoreColor(score) {
  if (score >= 80) return "#22c55e";
  if (score >= 60) return "#ca8a04";
  return "#dc5555";
}

export default function ResumeInterview() {
  const { user } = useAuth();
  const { theme, isDark } = useTheme();

  const [resumeFile, setResumeFile] = useState(null);
  const [resumeText, setResumeText] = useState("");
  const [interviewId, setInterviewId] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [answers, setAnswers] = useState([]);
  const [recording, setRecording] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("Upload your resume to begin.");
  const [error, setError] = useState("");
  const [report, setReport] = useState(null);
  const [secondsLeft, setSecondsLeft] = useState(ANSWER_SECONDS);
  const [questionReady, setQuestionReady] = useState(false);

  const recognitionRef = useRef(null);
  const recordingRef = useRef(false);
  const finalTextRef = useRef("");
  const interimTextRef = useRef("");
  const answersRef = useRef([]);
  const questionsRef = useRef([]);
  const resumeTextRef = useRef("");
  const interviewIdRef = useRef(null);
  const questionIndexRef = useRef(0);
  const startedAtRef = useRef(null);
  const segmentTimesRef = useRef([]);
  const submittedRef = useRef(false);
  const timerRef = useRef(null);
  const reportStartedRef = useRef(false);

  const currentQuestion = questions[questionIndex] || "";

  const pageStyle = {
    minHeight: "100%",
    width: "100%",
    boxSizing: "border-box",
    background: theme.bg,
    color: theme.text,
    padding: "22px 24px",
    transition: "background .2s ease, color .2s ease",
  };

  const cardStyle = {
    background: theme.cardBg,
    border: `1px solid ${theme.border}`,
    borderRadius: 12,
    padding: 18,
    marginBottom: 16,
    color: theme.text,
    boxSizing: "border-box",
  };

  const mutedStyle = { color: theme.subtext };

  const primaryButtonStyle = (disabled = false) => ({
    background: disabled ? theme.hover : isDark ? "#276b45" : "#0d5a27",
    color: disabled ? theme.subtext : "#ffffff",
    border: "1px solid transparent",
    borderRadius: 7,
    padding: "11px 18px",
    fontWeight: 650,
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.65 : 1,
  });

  useEffect(() => {
    return () => {
      clearInterval(timerRef.current);
      stopRecognition(true);

      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function getAccessToken() {
    const { data, error } = await supabase.auth.getSession();
    if (error) throw error;

    const token = data?.session?.access_token;
    if (!token) throw new Error("Please sign in again.");

    return token;
  }

  async function apiRequest(path, options = {}) {
    const token = await getAccessToken();

    const response = await fetch(`${API_BASE}/api/resume-interview${path}`, {
      ...options,
      headers: {
        Authorization: `Bearer ${token}`,
        ...(options.headers || {}),
      },
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(data.error || "Interview request failed.");
    }

    return data;
  }

  async function startInterview(event) {
    event.preventDefault();

    if (!resumeFile) {
      setError("Please choose your resume first.");
      return;
    }

    if (!user?.id) {
      setError("Please sign in before starting.");
      return;
    }

    setLoading(true);
    setError("");
    setReport(null);
    setAnswers([]);
    answersRef.current = [];
    setQuestions([]);
    questionsRef.current = [];
    setQuestionIndex(0);
    questionIndexRef.current = 0;
    setInterviewId(null);
    interviewIdRef.current = null;
    reportStartedRef.current = false;

    clearInterval(timerRef.current);
    stopRecognition(true);

    try {
      const formData = new FormData();
      formData.append("resume", resumeFile);

      setStatus("Analysing your resume and generating a fresh set of questions...");

      const started = await apiRequest("/start", {
        method: "POST",
        body: formData,
      });

      if (!started.resumeText) {
        throw new Error("The server did not return the analysed resume text.");
      }

      if (
        !Array.isArray(started.questions) ||
        started.questions.length !== MAX_QUESTIONS
      ) {
        throw new Error("The backend must return exactly six questions.");
      }

      resumeTextRef.current = started.resumeText;
      setResumeText(started.resumeText);

      questionsRef.current = started.questions;
      setQuestions(started.questions);

      const { data: saved, error: saveError } = await supabase
        .from("resume_interviews")
        .insert({
          user_id: user.id,
          resume_name: started.resumeName || resumeFile.name,
          resume_text: started.resumeText,
          current_question: started.questions[0],
          answers: [],
          status: "in_progress",
        })
        .select("id")
        .single();

      if (saveError) throw saveError;

      interviewIdRef.current = saved.id;
      setInterviewId(saved.id);

      setLoading(false);
      speakQuestion(0);
    } catch (err) {
      setError(err.message || "Could not start interview.");
      setStatus("Could not start interview.");
      setLoading(false);
    }
  }

  function speakQuestion(index) {
    const text = questionsRef.current[index];
    if (!text) return;

    setQuestionIndex(index);
    questionIndexRef.current = index;
    setAnswer("");
    finalTextRef.current = "";
    interimTextRef.current = "";
    segmentTimesRef.current = [];
    submittedRef.current = false;
    setSecondsLeft(ANSWER_SECONDS);
    setQuestionReady(false);

    setStatus(`Question ${index + 1} of ${MAX_QUESTIONS}. Listen to the question.`);

    if (!("speechSynthesis" in window)) {
      beginAnswer();
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-IN";
    utterance.rate = 0.95;
    utterance.onend = beginAnswer;
    utterance.onerror = beginAnswer;

    window.speechSynthesis.speak(utterance);
  }

  function beginAnswer() {
    if (submittedRef.current || recordingRef.current) return;

    setQuestionReady(true);
    startedAtRef.current = Date.now();
    setSecondsLeft(ANSWER_SECONDS);
    setStatus("Your 120-second answer time has started. Speak naturally.");

    clearInterval(timerRef.current);

    timerRef.current = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startedAtRef.current) / 1000);
      const remaining = Math.max(0, ANSWER_SECONDS - elapsed);

      setSecondsLeft(remaining);

      if (remaining <= 0) {
        clearInterval(timerRef.current);
        submitCurrentAnswer("time_expired");
      }
    }, 250);

    startRecognition();
  }

  function startRecognition() {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setError("Speech recognition requires Chrome or Edge.");
      setStatus("Speech recognition unavailable.");
      return;
    }

    let recognition;

    try {
      recognition = new SpeechRecognition();
    } catch {
      setError("Could not initialize speech recognition.");
      return;
    }

    recognition.lang = "en-IN";
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    recordingRef.current = true;
    setRecording(true);
    recognitionRef.current = recognition;

    recognition.onresult = (event) => {
      const receivedAt = Date.now();
      let interim = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        const spokenText = result[0]?.transcript || "";

        if (result.isFinal && spokenText.trim()) {
          const previous =
            segmentTimesRef.current[segmentTimesRef.current.length - 1];

          segmentTimesRef.current.push({
            text: spokenText,
            receivedAt,
            gapBeforeMs: previous
              ? Math.max(0, receivedAt - previous.receivedAt)
              : null,
          });

          finalTextRef.current +=
            (finalTextRef.current ? " " : "") + spokenText.trim();
        } else {
          interim += spokenText;
        }
      }

      interimTextRef.current = interim;

      setAnswer(
        [finalTextRef.current, interim].filter(Boolean).join(" ").trim()
      );
    };

    recognition.onerror = (event) => {
      if (
        event.error === "not-allowed" ||
        event.error === "service-not-allowed"
      ) {
        setError("Microphone permission denied. Allow microphone access.");
        setStatus("Microphone permission required.");
      } else if (event.error === "network") {
        setError("Speech recognition network error. Check your connection.");
      }
    };

    recognition.onend = () => {
      if (
        recordingRef.current &&
        !submittedRef.current &&
        startedAtRef.current &&
        Date.now() - startedAtRef.current < ANSWER_SECONDS * 1000
      ) {
        try {
          recognition.start();
          return;
        } catch {
          // Recognition could not restart.
        }
      }

      recordingRef.current = false;
      setRecording(false);

      if (recognitionRef.current === recognition) {
        recognitionRef.current = null;
      }
    };

    try {
      recognition.start();
    } catch (err) {
      recordingRef.current = false;
      setRecording(false);
      setError(err.message || "Could not start microphone.");
    }
  }

  function stopRecognition(silent = false) {
    recordingRef.current = false;
    setRecording(false);

    const recognition = recognitionRef.current;
    recognitionRef.current = null;

    if (recognition) {
      recognition.onend = null;
      try {
        recognition.stop();
      } catch {
        // Already stopped.
      }
    }

    if (!silent) clearInterval(timerRef.current);
  }

  async function submitCurrentAnswer(reason = "manual") {
    if (submittedRef.current || reportStartedRef.current) return;

    submittedRef.current = true;
    clearInterval(timerRef.current);
    stopRecognition(true);

    const elapsedSeconds = startedAtRef.current
      ? Math.min(
          ANSWER_SECONDS,
          Math.round((Date.now() - startedAtRef.current) / 1000)
        )
      : 0;

    const transcript = finalTextRef.current.trim();

    const entry = {
      question: questionsRef.current[questionIndexRef.current],
      answer: transcript,
      transcript,
      interimTranscriptAtSubmission: interimTextRef.current,
      speechSegments: segmentTimesRef.current.map((segment) => ({
        text: segment.text,
        offsetMs: Math.max(
          0,
          segment.receivedAt - (startedAtRef.current || segment.receivedAt)
        ),
        gapBeforeMs: segment.gapBeforeMs,
      })),
      elapsedSeconds,
      completionReason: reason,
      answeredAt: new Date().toISOString(),
    };

    const updated = [...answersRef.current, entry];
    answersRef.current = updated;
    setAnswers(updated);
    setLoading(true);
    setStatus("Answer saved. Preparing the next question...");

    try {
      const id = interviewIdRef.current;

      if (id) {
        const nextQuestionIndex = questionIndexRef.current + 1;
        const nextQuestion =
          nextQuestionIndex < MAX_QUESTIONS
            ? questionsRef.current[nextQuestionIndex]
            : questionsRef.current[MAX_QUESTIONS - 1];

        const { error: updateError } = await supabase
          .from("resume_interviews")
          .update({
            answers: updated,
            current_question: nextQuestion,
            updated_at: new Date().toISOString(),
          })
          .eq("id", id)
          .eq("user_id", user.id);

        if (updateError) throw updateError;
      }

      if (updated.length === MAX_QUESTIONS) {
        await finishInterview(updated);
        return;
      }

      setLoading(false);
      speakQuestion(questionIndexRef.current + 1);
    } catch (err) {
      setError(err.message || "Could not save your answer.");
      setStatus("Could not save answer. Please retry.");
      setLoading(false);
      submittedRef.current = false;
    }
  }

  async function finishInterview(finalAnswers) {
    if (reportStartedRef.current) return;

    reportStartedRef.current = true;
    setLoading(true);
    setStatus("All six answers are saved. Analysing your complete interview...");

    try {
      const finalReport = await apiRequest("/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resumeText: resumeTextRef.current,
          questions: questionsRef.current,
          answers: finalAnswers,
          analysisMode: "whole_interview",
        }),
      });

      setReport(finalReport);
      setStatus("Interview completed. Your report is ready.");

      if (interviewIdRef.current) {
        const { error: reportSaveError } = await supabase
          .from("resume_interviews")
          .update({
            answers: finalAnswers,
            report: finalReport,
            status: "completed",
            updated_at: new Date().toISOString(),
          })
          .eq("id", interviewIdRef.current)
          .eq("user_id", user.id);

        if (reportSaveError) {
          console.error("Could not save final report:", reportSaveError.message);
        }
      }

      const numeric = (value) =>
        Number.isFinite(Number(value)) ? Number(value) : null;

      try {
        await recordDashboardActivity({
          activityType: "interview_completed",
          interviewType: "resume",
          score: numeric(finalReport.overallScore),
          communicationScore: numeric(finalReport.communication),
          confidenceScore: numeric(finalReport.confidenceIndicators),
          speechClarityScore: numeric(finalReport.clarity),
          metadata: {
            resumeInterviewId: interviewIdRef.current,
            correctness: numeric(finalReport.correctness),
            conceptUnderstanding: numeric(finalReport.conceptUnderstanding),
            questionCount: MAX_QUESTIONS,
          },
        });
      } catch (activityError) {
        console.error("Could not save dashboard interview activity:", activityError);
      }

      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(
          new SpeechSynthesisUtterance(
            "Your interview is complete. Your report is ready."
          )
        );
      }
    } catch (err) {
      reportStartedRef.current = false;
      setError(err.message || "Could not generate the final interview report.");
      setStatus("Final analysis failed. Your six answers are saved; retry the report.");
    } finally {
      setLoading(false);
      setRecording(false);
      recordingRef.current = false;
    }
  }

  async function retryFinalReport() {
    if (answersRef.current.length === MAX_QUESTIONS) {
      await finishInterview(answersRef.current);
    }
  }

  const progress = (answers.length / MAX_QUESTIONS) * 100;
  const timerColor = secondsLeft <= 15 ? "#dc5555" : theme.text;

  return (
    <div className="resume-interview-page" style={pageStyle}>
      <style>{`
        .resume-interview-page {
          background: ${theme.bg} !important;
          color: ${theme.text} !important;
        }
        .resume-interview-page .resume-interview-card,
        .resume-interview-page .resume-upload-card {
          background: ${theme.cardBg} !important;
          color: ${theme.text} !important;
          border-color: ${theme.border} !important;
        }
        .resume-interview-page p,
        .resume-interview-page .interview-status,
        .resume-interview-page .interview-footnote {
          color: ${theme.subtext};
        }
        .resume-interview-page .interview-transcript {
          background: ${theme.inputBg} !important;
          color: ${theme.text} !important;
          border-color: ${theme.border} !important;
        }
        .resume-interview-page .interview-rules-grid,
        .resume-interview-page .interview-rule {
          border-color: ${theme.border} !important;
        }
        .resume-interview-page .interview-progress-track,
        .resume-interview-page .score-track {
          background: ${theme.hover} !important;
        }
        .resume-interview-page input[type="file"] {
          color: ${theme.text};
          max-width: 100%;
        }
        .resume-interview-page input[type="file"]::file-selector-button {
          background: #276b45;
          color: #fff;
          border: 0;
          border-radius: 6px;
          padding: 9px 14px;
          margin-right: 12px;
          cursor: pointer;
          font-weight: 600;
        }
        .resume-interview-page input[type="file"]::file-selector-button:hover {
          background: #1f5939;
        }
        .resume-interview-page .resume-primary-button {
          background: #14104b !important;
          color: #fff !important;
          border: 0 !important;
        }
        .resume-interview-page .resume-primary-button:hover:not(:disabled) {
          background: #1f5939 !important;
        }
      `}</style>

      <div className="resume-interview-container">
        <header className="resume-interview-header">
          <h1>Resume-Based AI Interview</h1>
          <p>
            Upload your resume, answer six personalized questions, and receive
            one complete AI analysis at the end.
          </p>
        </header>

        {!interviewId && (
          <form onSubmit={startInterview} className="resume-upload-card">
            <h3>Upload Resume</h3>
            <p>PDF or DOCX, maximum 8 MB.</p>

            <input
              type="file"
              accept=".pdf,.docx"
              onChange={(event) =>
                setResumeFile(event.target.files?.[0] || null)
              }
            />

            {resumeFile && (
              <p className="selected-resume-name">
                Selected: {resumeFile.name}
              </p>
            )}

            <button
              type="submit"
              disabled={loading || !resumeFile}
              className="resume-primary-button"
              style={primaryButtonStyle(loading || !resumeFile)}
            >
              {loading ? "Analysing Resume..." : "Start Resume Interview"}
            </button>
          </form>
        )}

        {interviewId && !report && (
          <>
            <section className="resume-interview-card">
              <div className="interview-rules-grid">
                <Rule value="6" label="QUESTIONS" theme={theme} />
                <Rule value="120 S" label="PER ANSWER" theme={theme} />
                <Rule value="1" label="TAKE EACH" theme={theme} />
                <Rule value="~12" label="MINUTES" theme={theme} />
              </div>

              <div className="interview-progress-heading">
                <span>QUESTION {questionIndex + 1} OF {MAX_QUESTIONS}</span>
                <span>{answers.length} / {MAX_QUESTIONS} COMPLETED</span>
              </div>

              <div className="interview-progress-track">
                <div
                  className="interview-progress-fill"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <h2 className="interview-question">{currentQuestion}</h2>
              <p className="interview-status">{status}</p>

              <div className="interview-timer-row">
                <div>
                  <div className="interview-timer-label">TIME REMAINING</div>
                  <div className="interview-timer" style={{ color: timerColor }}>
                    {String(Math.floor(secondsLeft / 60)).padStart(2, "0")}:
                    {String(secondsLeft % 60).padStart(2, "0")}
                  </div>
                </div>

                <span
                  className={
                    recording
                      ? "recording-indicator active"
                      : "recording-indicator"
                  }
                >
                  {recording
                    ? "● RECORDING"
                    : questionReady
                      ? "RECORDING PAUSED"
                      : "QUESTION PLAYING"}
                </span>
              </div>

              <div className="interview-transcript">
                {answer || (
                  <span className="transcript-placeholder">
                    Your spoken answer will appear here...
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => submitCurrentAnswer("manual")}
                disabled={!questionReady || loading || answers.length >= MAX_QUESTIONS}
                className="resume-primary-button"
                style={primaryButtonStyle(!questionReady || loading)}
              >
                {loading ? "Saving..." : "Submit Answer"}
              </button>

              <p className="interview-footnote">
                Your answer is submitted automatically when the 120-second
                timer ends. You cannot retry a submitted question.
              </p>
            </section>

            <ScreenShare />

            <section className="resume-interview-card interview-progress-card">
              <h3>Interview progress</h3>
              <p>
                Your answers are being collected. Individual scores and
                feedback will not be shown until all six questions are complete.
              </p>

              <div className="question-progress-dots">
                {Array.from({ length: MAX_QUESTIONS }, (_, index) => (
                  <div
                    key={index}
                    title={`Question ${index + 1}`}
                    className={
                      index < answers.length
                        ? "question-dot completed"
                        : index === questionIndex
                          ? "question-dot current"
                          : "question-dot"
                    }
                  />
                ))}
              </div>
            </section>
          </>
        )}

        {report && (
          <section className="resume-interview-card final-report">
            <h2>Final Interview Report</h2>

            <h1 style={{ color: getScoreColor(report.overallScore || 0) }}>
              {report.overallScore || 0}/100
            </h1>

            <p>{report.summary}</p>

            <h3>Scores</h3>
            <ScoreLine label="Correctness" value={report.correctness} theme={theme} />
            <ScoreLine
              label="Concept Understanding"
              value={report.conceptUnderstanding}
              theme={theme}
            />
            <ScoreLine label="Clarity" value={report.clarity} theme={theme} />
            <ScoreLine
              label="Communication"
              value={report.communication}
              theme={theme}
            />
            <ScoreLine
              label="Speech Confidence Indicators"
              value={report.confidenceIndicators}
              theme={theme}
            />

            <h3>Strengths</h3>
            <ul>
              {(report.strengths || []).map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>

            <h3>Areas to Improve</h3>
            <ul>
              {(report.areasToImprove || []).map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>

            <h3>Recommended Topics</h3>
            <ul>
              {(report.recommendedTopics || []).map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>

            <h3>Question-by-Question Analysis</h3>

            {answers.map((item, index) => {
              const feedback = (report.questionFeedback || [])[index];

              return (
                <div className="question-report" key={index}>
                  <strong>{index + 1}. {item.question}</strong>
                  <p>
                    Transcript: {item.transcript || "(No speech detected)"}
                  </p>
                  <small>
                    Answer time: {item.elapsedSeconds}s · {item.completionReason}
                  </small>
                  {feedback && <p>{feedback.feedback}</p>}
                </div>
              );
            })}

            <button
              type="button"
              className="resume-primary-button"
              style={primaryButtonStyle(false)}
              onClick={() => {
                setInterviewId(null);
                interviewIdRef.current = null;
                setQuestions([]);
                questionsRef.current = [];
                setAnswers([]);
                answersRef.current = [];
                setReport(null);
                setResumeText("");
                resumeTextRef.current = "";
                setResumeFile(null);
                setQuestionIndex(0);
                questionIndexRef.current = 0;
                setSecondsLeft(ANSWER_SECONDS);
                setError("");
                setStatus("Upload your resume to begin a new interview.");
                reportStartedRef.current = false;
              }}
            >
              Start a New Interview
            </button>
          </section>
        )}

        {error && <p className="resume-error">{error}</p>}

        {loading && (
          <p className="resume-loading">
            Please wait. The AI is processing...
          </p>
        )}

        {answers.length === MAX_QUESTIONS && !report && !loading && (
          <button
            onClick={retryFinalReport}
            className="resume-primary-button"
            style={primaryButtonStyle(false)}
          >
            Generate Final Report
          </button>
        )}
      </div>
    </div>
  );
}

function Rule({ value, label, theme }) {
  return (
    <div className="interview-rule" style={{ borderColor: theme.border }}>
      <div className="interview-rule-value">{value}</div>
      <div className="interview-rule-label">{label}</div>
    </div>
  );
}

function ScoreLine({ label, value = 0, theme }) {
  const score = Math.max(0, Math.min(100, Number(value) || 0));

  return (
    <div className="score-line">
      <div className="score-line-heading">
        <span>{label}</span>
        <strong>{score}/100</strong>
      </div>

      <div className="score-track" style={{ background: theme.hover }}>
        <div
          className="score-fill"
          style={{
            width: `${score}%`,
            background: getScoreColor(score),
          }}
        />
      </div>
    </div>
  );
}
