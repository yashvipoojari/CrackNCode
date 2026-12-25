import React, { useCallback, useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { supabase } from "../../supabase";
import "./CandidateInterview.css";

const API_BASE = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/$/, "");
const LANGUAGES = [
  { label: "English (India)", value: "en-IN" },
  { label: "English (US)", value: "en-US" },
  { label: "Hindi", value: "hi-IN" },
  { label: "Marathi", value: "mr-IN" }
];

async function candidateApi(path, body) {
  const { data, error } = await supabase.auth.getSession();
  if (error) throw error;
  const token = data?.session?.access_token;
  if (!token) throw new Error("Your sign-in session has expired. Please sign in again.");
  const response = await fetch(`${API_BASE}/api/v2${path}`, {
    method: body === undefined ? "GET" : "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body)
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok && response.status !== 202) throw new Error(payload.error || "The interview request failed.");
  return { status: response.status, ...payload };
}

export default function CandidateInterview() {
  const { sessionId } = useParams();
  const [session, setSession] = useState(null);
  const [turn, setTurn] = useState(null);
  const [answer, setAnswer] = useState("");
  const [language, setLanguage] = useState("en-IN");
  const [recording, setRecording] = useState(false);
  const [interim, setInterim] = useState("");
  const [waiting, setWaiting] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [working, setWorking] = useState(false);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("Preparing your interview…");
  const recognitionRef = useRef(null);

  const requestNext = useCallback(async () => {
    setError("");
    setWorking(true);
    try {
      const result = await candidateApi(`/interviews/${sessionId}/next`, {});
      if (result.waitingForReview) {
        setTurn(null);
        setWaiting(true);
        setStatus("Your response is saved and waiting for evidence review. The next question will be selected after the evidence is validated.");
      } else if (result.completed) {
        setTurn(null);
        setWaiting(false);
        setCompleted(true);
        setStatus("Your assessment is complete. Thank you for taking part.");
      } else if (result.turn) {
        setTurn(result.turn);
        setAnswer("");
        setInterim("");
        setWaiting(false);
        setStatus("A new question has been selected for your assessment.");
      }
    } catch (e) {
      setError(e.message);
    } finally {
      setWorking(false);
    }
  }, [sessionId]);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const data = await candidateApi(`/interviews/${sessionId}`);
        if (!active) return;
        setSession(data);
        const unanswered = [...(data.turns || [])].reverse().find(item => !item.responseText);
        if (unanswered) {
          setTurn({
            id: unanswered.id,
            turnNumber: unanswered.turnNumber,
            competencyCode: unanswered.competencyCode,
            questionType: unanswered.questionType,
            prompt: unanswered.prompt,
            difficultyLevel: unanswered.difficultyLevel
          });
          setStatus("Your interview is ready to continue.");
        } else if (data.session.status === "completed") {
          setCompleted(true);
          setStatus("Your assessment is complete.");
        } else {
          await requestNext();
        }
      } catch (e) {
        if (active) setError(e.message);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
      if (recognitionRef.current) {
        recognitionRef.current.onresult = null;
        recognitionRef.current.onerror = null;
        recognitionRef.current.onend = null;
        try { recognitionRef.current.stop(); } catch {}
      }
      window.speechSynthesis?.cancel();
    };
  }, [sessionId, requestNext]);

  function speakQuestion() {
    if (!turn?.prompt || !window.speechSynthesis) {
      setError("Spoken playback is not available in this browser. You can still read the question and answer by text.");
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(turn.prompt);
    utterance.lang = language;
    utterance.rate = 0.96;
    window.speechSynthesis.speak(utterance);
  }

  function startRecording() {
    if (!turn || recording) return;
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setError("Live speech recognition is unavailable in this browser. Please use the answer box below.");
      return;
    }
    setError("");
    const recognition = new SpeechRecognition();
    recognition.lang = language;
    recognition.lastConfidence = null;
    recognition.continuous = true;
    recognition.interimResults = true;
    recognitionRef.current = recognition;

    recognition.onresult = event => {
      let finalText = "";
      let interimText = "";
      let confidence = null;
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        const text = result[0]?.transcript || "";
        if (result.isFinal) {
          finalText += text;
          const value = Number(result[0]?.confidence);
          if (Number.isFinite(value) && value > 0) confidence = value;
        } else {
          interimText += text;
        }
      }
      if (finalText.trim()) setAnswer(previous => `${previous}${previous ? " " : ""}${finalText.trim()}`);
      setInterim(interimText);
      if (confidence !== null) recognitionRef.current.lastConfidence = confidence;
    };
    recognition.onerror = event => {
      if (event.error !== "no-speech" && event.error !== "aborted") setError(`Microphone error: ${event.error}`);
    };
    recognition.onend = () => {
      setRecording(false);
      setInterim("");
    };
    try {
      recognition.start();
      setRecording(true);
    } catch (e) {
      setError(e.message || "Could not start microphone capture.");
    }
  }

  function stopRecording() {
    try { recognitionRef.current?.stop(); } catch {}
    setRecording(false);
    setInterim("");
  }

  async function submitAnswer() {
    if (!turn || !answer.trim()) {
      setError("Record or type an answer before continuing.");
      return;
    }
    setError("");
    setWorking(true);
    try {
      if (recording) stopRecording();
      await candidateApi(`/interviews/${sessionId}/turns/${turn.id}/response`, {
        responseText: answer.trim(),
        transcriptConfidence: recognitionRef.current?.lastConfidence ?? null
      });
      setTurn(null);
      setWaiting(true);
      setStatus("Your response has been saved. The assessment reviewer will validate the evidence before the next adaptive question.");
      setAnswer("");
    } catch (e) {
      setError(e.message);
    } finally {
      setWorking(false);
    }
  }

  async function endInterview() {
    setError("");
    setWorking(true);
    try {
      if (recording) stopRecording();
      await candidateApi(`/interviews/${sessionId}/complete`, {});
      setCompleted(true);
      setWaiting(false);
      setStatus("You have ended the assessment. Thank you for participating.");
    } catch (e) {
      setError(e.message);
    } finally {
      setWorking(false);
    }
  }

  const answeredTurns = session?.turns?.filter(item => item.responseText)?.length || 0;

  if (loading) return <main className="cnc-candidate-page"><div className="cnc-candidate-card">Loading your interview…</div></main>;

  return (
    <main className="cnc-candidate-page">
      <section className="cnc-interview-shell">
        <header className="cnc-interview-header">
          <div>
            <div className="cnc-candidate-brand">CRACKNCODE <span>INTELLIGENCE</span></div>
            <h1>{session?.job?.title || "Company assessment interview"}</h1>
            <p>{session?.job?.job_family || "Role-specific"} · Voice-first assessment</p>
          </div>
          <div className="cnc-interview-time">
            <span>SESSION STATUS</span>
            <strong>{completed ? "Completed" : session?.session?.status?.replace("_"," ") || "In progress"}</strong>
          </div>
        </header>

        <div className="cnc-interview-progress">
          <div><strong>{answeredTurns}</strong><span>responses saved</span></div>
          <div><strong>{session?.blueprint?.competencies?.length || 0}</strong><span>role competencies</span></div>
          <div><strong>{Math.round((session?.session?.time_budget_seconds || 0) / 60)} min</strong><span>time budget</span></div>
        </div>

        {error && <div className="cnc-candidate-error" role="alert">{error}</div>}

        {!completed && turn && (
          <section className="cnc-question-card">
            <div className="cnc-question-meta">
              <span>QUESTION {turn.turnNumber}</span>
              <span>{turn.competencyCode?.replaceAll("_"," ")}</span>
              <span>LEVEL {turn.difficultyLevel || 1}</span>
            </div>
            <h2>{turn.prompt}</h2>
            <div className="cnc-voice-actions">
              <button className="cnc-candidate-secondary" onClick={speakQuestion}>▶ Read question aloud</button>
              {!recording ? (
                <button className="cnc-candidate-primary" onClick={startRecording}>● Start speaking</button>
              ) : (
                <button className="cnc-candidate-stop" onClick={stopRecording}>■ Stop recording</button>
              )}
            </div>
            <label className="cnc-answer-label" htmlFor="candidate-answer">Your answer / live transcript</label>
            <textarea id="candidate-answer" value={answer} onChange={e => { setAnswer(e.target.value); if (recognitionRef.current) recognitionRef.current.lastConfidence = null; }} rows={7} placeholder="Your spoken answer will appear here. You can also type or correct your response." />
            {interim && <div className="cnc-interim-caption"><span>Listening</span> {interim}</div>}
            <div className="cnc-question-footer">
              <small>Your transcript is editable before submission. It is not scored solely by speech recognition.</small>
              <button className="cnc-candidate-primary" disabled={working || !answer.trim()} onClick={submitAnswer}>{working ? "Saving response…" : "Submit answer"}</button>
            </div>
          </section>
        )}

        {!completed && waiting && (
          <section className="cnc-waiting-card">
            <div className="cnc-waiting-icon">◷</div>
            <h2>Evidence review in progress</h2>
            <p>{status}</p>
            <button className="cnc-candidate-primary" disabled={working} onClick={requestNext}>{working ? "Checking…" : "Check for next question"}</button>
          </section>
        )}

        {completed && (
          <section className="cnc-waiting-card">
            <div className="cnc-waiting-icon">✓</div>
            <h2>Assessment finished</h2>
            <p>{status}</p>
          </section>
        )}

        <footer className="cnc-interview-footer">
          <span>Take your time. You can ask for a question to be repeated.</span>
          {!completed && <button className="cnc-text-button" onClick={endInterview} disabled={working}>End assessment</button>}
        </footer>
      </section>
    </main>
  );
}
