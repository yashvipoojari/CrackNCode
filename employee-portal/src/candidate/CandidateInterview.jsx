import React, { useCallback, useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { supabase } from "../lib/supabase";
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
  const [remainingSeconds, setRemainingSeconds] = useState(null);
  const [candidateReport, setCandidateReport] = useState(null);
  const [reportMessage, setReportMessage] = useState("");
  const [simulations, setSimulations] = useState([]);
  const [simulationDrafts, setSimulationDrafts] = useState({});
  const [simulationWorking, setSimulationWorking] = useState("");
  const recognitionRef = useRef(null);

  const formatRemaining = seconds => {
    const safe = Math.max(0, Number(seconds) || 0);
    return `${String(Math.floor(safe / 60)).padStart(2,"0")}:${String(safe % 60).padStart(2,"0")}`;
  };

  const checkCandidateReport = useCallback(async () => {
    setReportMessage("");
    try {
      const result = await candidateApi(`/interviews/${sessionId}/report`);
      setCandidateReport(result.report || null);
      setReportMessage("");
    } catch (e) {
      setCandidateReport(null);
      setReportMessage(e.message || "The report has not been released yet.");
    }
  }, [sessionId]);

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
        const simulationData = await candidateApi(`/interviews/${sessionId}/simulations`);
        if (!active) return;
        const tasks = simulationData.simulations || [];
        setSimulations(tasks);
        setSimulationDrafts(Object.fromEntries(tasks.map(task => [
          task.id,
          task.submission?.response?.response || ""
        ])));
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

  useEffect(() => {
    if (!session?.session?.started_at || !session?.session?.time_budget_seconds) return undefined;
    const updateRemaining = () => {
      const deadline = new Date(session.session.started_at).getTime() + Number(session.session.time_budget_seconds) * 1000;
      setRemainingSeconds(Math.max(0, Math.ceil((deadline - Date.now()) / 1000)));
    };
    updateRemaining();
    const timer = window.setInterval(updateRemaining, 1000);
    return () => window.clearInterval(timer);
  }, [session?.session?.started_at, session?.session?.time_budget_seconds]);

  useEffect(() => {
    if (completed) checkCandidateReport();
  }, [completed, checkCandidateReport]);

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
    if (!turn || recording || remainingSeconds === 0) return;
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
    if (!turn || remainingSeconds === 0 || !answer.trim()) {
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

  async function submitSimulation(simulationId) {
    const response = String(simulationDrafts[simulationId] || "").trim();
    if (!response) {
      setError("Write your response to the work simulation before submitting.");
      return;
    }
    setError("");
    setSimulationWorking(simulationId);
    try {
      await candidateApi(`/interviews/${sessionId}/simulations/${simulationId}/submission`, { response });
      const refreshed = await candidateApi(`/interviews/${sessionId}/simulations`);
      setSimulations(refreshed.simulations || []);
      setStatus("Your work simulation has been submitted for evidence review.");
    } catch (e) {
      setError(e.message);
    } finally {
      setSimulationWorking("");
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
            <span>TIME REMAINING</span>
            <strong>{remainingSeconds == null ? "—" : formatRemaining(remainingSeconds)}</strong>
            <small>{completed ? "Completed" : remainingSeconds === 0 ? "Time elapsed" : session?.session?.status?.replace("_"," ") || "In progress"}</small>
          </div>
        </header>

        <div className="cnc-interview-progress">
          <div><strong>{answeredTurns}</strong><span>responses saved</span></div>
          <div><strong>{session?.blueprint?.competencies?.length || 0}</strong><span>role competencies</span></div>
          <div><strong>{Math.round((session?.session?.time_budget_seconds || 0) / 60)} min</strong><span>time budget</span></div>
        </div>

        {error && <div className="cnc-candidate-error" role="alert">{error}</div>}

        {!completed && simulations.map(simulation => (
          <section className="cnc-simulation-card" key={simulation.id}>
            <div className="cnc-question-meta">
              <span>PRACTICAL WORK SAMPLE</span>
              <span>{simulation.work_type?.replaceAll("_"," ")}</span>
              <span>{simulation.competency?.name || simulation.competency?.code}</span>
            </div>
            <h2>{simulation.title}</h2>
            <p className="cnc-simulation-instructions">{simulation.instructions}</p>
            <div className="cnc-simulation-scenario">
              {Object.entries(simulation.scenario || {}).map(([key,value]) => (
                <div className="cnc-scenario-block" key={key}>
                  <strong>{key.replaceAll("_"," ")}</strong>
                  {Array.isArray(value) ? (
                    <ul>{value.map((item,index) => (
                      <li key={index}>
                        {typeof item === "string" ? item : Object.entries(item || {}).map(([k,v])=>`${k.replaceAll("_"," ")}: ${v}`).join(" · ")}
                      </li>
                    ))}</ul>
                  ) : <p>{String(value)}</p>}
                </div>
              ))}
            </div>
            <div className="cnc-simulation-deliverables">
              <strong>Your deliverables</strong>
              <ul>{(simulation.expected_deliverables || []).map((item,index)=><li key={index}>{item}</li>)}</ul>
              <small>AI assistance policy for this task: {simulation.ai_policy}. Be transparent about any assistance used in your response.</small>
            </div>
            <label className="cnc-answer-label" htmlFor={`simulation-${simulation.id}`}>Your work sample response</label>
            <textarea
              id={`simulation-${simulation.id}`}
              value={simulationDrafts[simulation.id] || ""}
              disabled={simulation.submission?.status === "reviewed" || remainingSeconds === 0}
              onChange={e=>setSimulationDrafts(current=>({...current,[simulation.id]:e.target.value}))}
              rows={7}
              maxLength={20000}
              placeholder="Explain your investigation, assumptions, decision, deliverables and how you would validate the outcome."
            />
            <div className="cnc-question-footer">
              <small>{simulation.submission?.status === "reviewed" ? "Your response has been reviewed and its evidence has been recorded." : simulation.submission?.status === "pending_review" ? "Response submitted. You can revise it until a reviewer records evidence." : `${Math.round(simulation.duration_seconds / 60)} minute suggested work sample. This is part of the same job-specific assessment.`}</small>
              {simulation.submission?.status !== "reviewed" && (
                <button className="cnc-candidate-primary" disabled={Boolean(simulationWorking) || remainingSeconds === 0 || !(simulationDrafts[simulation.id] || "").trim()} onClick={()=>submitSimulation(simulation.id)}>
                  {simulationWorking === simulation.id ? "Submitting…" : simulation.submission ? "Update submission" : "Submit work sample"}
                </button>
              )}
            </div>
          </section>
        ))}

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
                <button className="cnc-candidate-primary" onClick={startRecording} disabled={remainingSeconds === 0}>● Start speaking</button>
              ) : (
                <button className="cnc-candidate-stop" onClick={stopRecording}>■ Stop recording</button>
              )}
            </div>
            <label className="cnc-answer-label" htmlFor="candidate-answer">Your answer / live transcript</label>
            <textarea id="candidate-answer" value={answer} disabled={remainingSeconds === 0} onChange={e => { setAnswer(e.target.value); if (recognitionRef.current) recognitionRef.current.lastConfidence = null; }} rows={7} placeholder="Your spoken answer will appear here. You can also type or correct your response." />
            {interim && <div className="cnc-interim-caption"><span>Listening</span> {interim}</div>}
            <div className="cnc-question-footer">
              <small>{remainingSeconds === 0 ? "The time budget has elapsed. Your current answer can no longer be submitted." : "Your transcript is editable before submission. It is not scored solely by speech recognition."}</small>
              <button className="cnc-candidate-primary" disabled={working || remainingSeconds === 0 || !answer.trim()} onClick={submitAnswer}>{working ? "Saving response…" : "Submit answer"}</button>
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
            {!candidateReport && (
              <div className="cnc-report-pending">
                <p>{reportMessage || "Your evidence report will appear here after the hiring team reviews and releases it."}</p>
                <button className="cnc-candidate-secondary" onClick={checkCandidateReport}>Check report availability</button>
              </div>
            )}
          </section>
        )}

        {candidateReport && (
          <section className="cnc-question-card cnc-candidate-report">
            <div className="cnc-candidate-kicker">RELEASED ASSESSMENT REPORT</div>
            <h2>{candidateReport.report?.job?.title || "Your assessment report"}</h2>
            <p>This report contains evidence recorded against the role's approved competencies. It is not an automated hiring decision.</p>
            <div className="cnc-report-competencies">
              {(candidateReport.report?.competencies || []).map(item => (
                <article key={item.code}>
                  <div><strong>{item.name}</strong><span className={`cnc-pipeline-status status-${item.evidence_status}`}>{String(item.evidence_status || "").replaceAll("_"," ")}</span></div>
                  <small>{item.importance} importance · {item.evidence_count} evidence item(s)</small>
                  <p>{item.latest_summary || (item.evidence_status === "not_assessed" ? "This competency was not assessed during the session." : "No evidence summary was provided.")}</p>
                  {item.latest_proficiency_level != null && <small>Reviewer-assessed level: {item.latest_proficiency_level}/4</small>}
                </article>
              ))}
            </div>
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
