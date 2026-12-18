import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Editor from "@monaco-editor/react";
import { useTheme } from "../context/ThemeContext";
import { PROBLEMS } from "../data/problems";
import { executeJavaScript } from "../utils/codeRunner";
import { analyzeSpeech } from "../utils/speechMetrics";
import { recordDashboardActivity } from "../utils/dashboardActivity";

function Session() {
  const navigate = useNavigate();
  const { theme: t } = useTheme();

  const [selectedProblem, setSelectedProblem] = useState(PROBLEMS[0]);
  const [code, setCode] = useState(PROBLEMS[0].starterCode.javascript);
  const [transcript, setTranscript] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [output, setOutput] = useState("");
  const [isRunningCode, setIsRunningCode] = useState(false);
  const [seconds, setSeconds] = useState(0);

  const recognitionRef = useRef(null);
  const codeRef = useRef(code);
  const transcriptRef = useRef(transcript);
  const snapshotsRef = useRef([]);
  const timerRef = useRef(null);

  useEffect(() => { codeRef.current = code; }, [code]);
  useEffect(() => { transcriptRef.current = transcript; }, [transcript]);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = "en-US";

      recognition.onresult = (event) => {
        let current = "";
        for (let i = 0; i < event.results.length; i++) {
          current += event.results[i][0].transcript + " ";
        }
        setTranscript(current);
      };
      recognitionRef.current = recognition;
    }

    const interval = setInterval(() => {
      snapshotsRef.current.push({
        code: codeRef.current,
        takenAt: new Date().toISOString()
      });
    }, 15000);

    return () => {
      clearInterval(interval);
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const handleProblemChange = (e) => {
    const prob = PROBLEMS.find((p) => p.id === e.target.value);
    if (prob) {
      setSelectedProblem(prob);
      setCode(prob.starterCode.javascript);
    }
  };

  const toggleRecording = () => {
    if (!recognitionRef.current) {
      alert("Browser does not support native speech recognition. Please use Chrome or Edge.");
      return;
    }

    if (isRecording) {
      recognitionRef.current.stop();
      setIsRecording(false);
      clearInterval(timerRef.current);
    } else {
      recognitionRef.current.start();
      setIsRecording(true);
      timerRef.current = setInterval(() => setSeconds((prev) => prev + 1), 1000);
    }
  };

  const handleRunCode = async () => {
    setIsRunningCode(true);
    const res = await executeJavaScript(code);
    setOutput(res.output);
    setIsRunningCode(false);
  };

  const handleEndSession = async () => {
    if (isRecording && recognitionRef.current) {
      recognitionRef.current.stop();
    }

    const speechAnalysis = analyzeSpeech(transcriptRef.current, seconds);

    const sessionData = {
      id: "sess_" + Date.now(),
      problemTitle: selectedProblem.title,
      codeLanguage: "javascript",
      finalCode: codeRef.current,
      transcript: transcriptRef.current,
      codeSnapshots: snapshotsRef.current,
      speechMetrics: speechAnalysis,
      codingScore: output && !output.includes("ERROR") ? 85 : 50,
      createdAt: new Date().toISOString()
    };

    try {
      await recordDashboardActivity({ activityType: "interview_completed", interviewType: "practice", metadata: { problemTitle: sessionData.problemTitle, speechMetrics: speechAnalysis, durationSeconds: seconds } });
    } catch (e) { console.error("Could not save dashboard interview activity:", e); }

    const existingSessions = JSON.parse(localStorage.getItem("interview_sessions") || "[]");
    localStorage.setItem("interview_sessions", JSON.stringify([sessionData, ...existingSessions]));

    navigate(`/report/${sessionData.id}`);
  };

  return (
    <div style={{ color: t.text, padding: "1.5rem", height: "100%", display: "flex", flexDirection: "column", boxSizing: "border-box" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
        <div>
          <select value={selectedProblem.id} onChange={handleProblemChange} style={selectStyle(t)}>
            {PROBLEMS.map((p) => (
              <option key={p.id} value={p.id}>{p.title} ({p.difficulty})</option>
            ))}
          </select>
        </div>

        <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
          <span style={{ fontSize: "0.85rem", color: t.subtext, marginRight: "0.5rem" }}>Timer: {seconds}s</span>
          <button onClick={toggleRecording} style={btnStyle(isRecording ? "#ef4444" : "#22c55e", "#fff", t)}>
            {isRecording ? "Stop Recording" : "Start Recording"}
          </button>
          <button onClick={handleRunCode} disabled={isRunningCode} style={btnStyle("#7b5cff", "#fff", t)}>
            {isRunningCode ? "Running..." : "Run Code"}
          </button>
          <button onClick={handleEndSession} style={btnStyle(t.cardBg, t.text, t)}>
            End Session & View Report
          </button>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "300px 1fr", gap: "1rem", flex: 1, minHeight: 0 }}>
        <div style={{ background: t.cardBg, border: `1px solid ${t.border}`, borderRadius: "8px", padding: "1rem", overflowY: "auto" }}>
          <h3>{selectedProblem.title}</h3>
          <p style={{ fontSize: "0.85rem", color: t.subtext, lineHeight: 1.5 }}>{selectedProblem.description}</p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "1rem", minHeight: 0 }}>
          <div style={{ flex: 1, border: `1px solid ${t.border}`, borderRadius: "8px", overflow: "hidden" }}>
            <Editor height="100%" language="javascript" theme="vs-dark" value={code} onChange={(val) => setCode(val)} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", height: "140px" }}>
            <div style={{ background: t.cardBg, border: `1px solid ${t.border}`, borderRadius: "8px", padding: "0.75rem", overflowY: "auto", fontSize: "0.85rem", fontFamily: "monospace" }}>
              <strong style={{ color: t.subtext }}>Console Output:</strong>
              <pre style={{ margin: "0.25rem 0 0", color: output.includes("ERROR") ? "#ef4444" : t.text }}>{output || "Run code to see output..."}</pre>
            </div>

            <div style={{ background: t.cardBg, border: `1px solid ${t.border}`, borderRadius: "8px", padding: "0.75rem", overflowY: "auto", fontSize: "0.85rem" }}>
              <strong style={{ color: t.subtext }}>Live Transcript:</strong>
              <p style={{ margin: "0.25rem 0 0", color: transcript ? t.text : t.faint }}>{transcript || "Speak to record transcription..."}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const selectStyle = (t) => ({ background: t.cardBg, color: t.text, border: `1px solid ${t.border}`, padding: "0.5rem", borderRadius: "6px" });
const btnStyle = (bg, color, t) => ({ background: bg, color: color, border: `1px solid ${t.border}`, padding: "0.5rem 1rem", borderRadius: "6px", cursor: "pointer", fontWeight: 600 });

export default Session;