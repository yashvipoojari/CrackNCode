
import React, { useEffect, useRef, useState } from "react";
import { supabase } from "../supabase";
import { useTheme } from "../context/ThemeContext";

const LANGUAGES = [
  { label: "English (India)", value: "en-IN" },
  { label: "English (US)", value: "en-US" },
  { label: "Hindi", value: "hi-IN" },
  { label: "Marathi", value: "mr-IN" },
  { label: "Gujarati", value: "gu-IN" },
  { label: "Tamil", value: "ta-IN" },
];

const STORAGE_KEY = "interview_transcription_history";

const getUserStorageKey = (userId) => `${STORAGE_KEY}:${userId}`;

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const remaining = seconds % 60;

  return (
    String(minutes).padStart(2, "0") +
    ":" +
    String(remaining).padStart(2, "0")
  );
}

export default function Transcription() {
  const { theme, isDark } = useTheme();

  const [language, setLanguage] = useState("en-IN");
  const [transcript, setTranscript] = useState("");
  const [interimTranscript, setInterimTranscript] = useState("");
  const [history, setHistory] = useState([]);
  const [currentUserId, setCurrentUserId] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [seconds, setSeconds] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [status, setStatus] = useState("Ready to record.");
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const recognitionRef = useRef(null);
  const timerRef = useRef(null);
  const transcriptRef = useRef("");
  const secondsRef = useRef(0);
  const shouldContinueRef = useRef(false);

  const cardStyle = {
    background: theme.cardBg,
    border: `1px solid ${theme.border}`,
    borderRadius: 12,
    padding: 20,
    marginBottom: 18,
    width: "100%",
    boxSizing: "border-box",
    color: theme.text,
  };

  const button = (background, disabled = false) => ({
    background,
    color: "#fff",
    border: "none",
    borderRadius: 7,
    padding: "11px 17px",
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.55 : 1,
    fontWeight: 600,
  });

  const greenButton = (disabled = false) =>
    button(disabled ? theme.hover : "#276b45", disabled);

  const secondaryButton = (disabled = false) =>
    button(isDark ? "#48424f" : "#e9e3ef", disabled);

  useEffect(() => {
    let active = true;

    const loadUserHistory = (user) => {
      if (!active) return;

      const userId = user?.id || null;
      setCurrentUserId(userId);

      if (!userId) {
        setHistory([]);
        return;
      }

      try {
        const saved = JSON.parse(
          localStorage.getItem(getUserStorageKey(userId)) || "[]"
        );
        setHistory(Array.isArray(saved) ? saved : []);
      } catch {
        setHistory([]);
      }
    };

    supabase.auth
      .getSession()
      .then(({ data, error: sessionError }) => {
        if (sessionError) throw sessionError;
        loadUserHistory(data.session?.user || null);
      })
      .catch((authError) => {
        console.error("Could not load the signed-in user:", authError);
        loadUserHistory(null);
      })
      .finally(() => {
        if (active) setAuthLoading(false);
      });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      loadUserHistory(session?.user || null);
      setAuthLoading(false);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
      shouldContinueRef.current = false;
      clearInterval(timerRef.current);

      if (recognitionRef.current) {
        recognitionRef.current.onresult = null;
        recognitionRef.current.onend = null;
        recognitionRef.current.onerror = null;
        try {
          recognitionRef.current.stop();
        } catch {
          // Already stopped.
        }
      }
    };
  }, []);

  function startRecording() {
    if (isRecording) return;

    if (!currentUserId) {
      setError("Please sign in before starting a transcription.");
      return;
    }

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setError(
        "Speech recognition is not supported in this browser. Please use Google Chrome or Microsoft Edge."
      );
      setStatus("Browser speech recognition is unavailable.");
      return;
    }

    setError("");
    setInterimTranscript("");

    const recognition = new SpeechRecognition();
    recognition.lang = language;
    recognition.continuous = true;
    recognition.interimResults = true;
    recognitionRef.current = recognition;
    shouldContinueRef.current = true;

    recognition.onresult = (event) => {
      let finalText = "";
      let interimText = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        const spokenText = result[0]?.transcript || "";

        if (result.isFinal) finalText += spokenText;
        else interimText += spokenText;
      }

      if (finalText.trim()) {
        const updated = `${transcriptRef.current}${transcriptRef.current ? " " : ""}${finalText.trim()}`.trim();
        transcriptRef.current = updated;
        setTranscript(updated);
      }

      setInterimTranscript(interimText);
    };

    recognition.onerror = (event) => {
      console.error("Browser speech recognition error:", event.error);

      if (
        event.error === "not-allowed" ||
        event.error === "service-not-allowed"
      ) {
        shouldContinueRef.current = false;
        setIsRecording(false);
        clearInterval(timerRef.current);
        setError(
          "Microphone permission or browser speech service was denied. Check your browser permissions."
        );
        setStatus("Recording stopped.");
      } else if (event.error !== "no-speech" && event.error !== "aborted") {
        setError(`Speech recognition error: ${event.error}`);
      }
    };

    recognition.onend = () => {
      if (shouldContinueRef.current) {
        try {
          recognition.start();
        } catch {
          // Browser did not allow a restart.
        }
      } else {
        setIsRecording(false);
        setInterimTranscript("");
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };

    try {
      recognition.start();
      setIsRecording(true);
      setStatus("Listening to your device microphone...");
      secondsRef.current = 0;
      setSeconds(0);

      timerRef.current = setInterval(() => {
        secondsRef.current += 1;
        setSeconds(secondsRef.current);
      }, 1000);
    } catch (startError) {
      shouldContinueRef.current = false;
      setIsRecording(false);
      setError(startError.message || "Could not start speech recognition.");
      setStatus("Recording could not start.");
    }
  }

  function stopRecording() {
    shouldContinueRef.current = false;
    clearInterval(timerRef.current);
    timerRef.current = null;
    setIsRecording(false);
    setInterimTranscript("");

    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Already stopped.
      }
    }

    setStatus("Recording stopped.");
  }

  function clearTranscript() {
    if (shouldContinueRef.current) stopRecording();

    transcriptRef.current = "";
    setTranscript("");
    setInterimTranscript("");
    setSeconds(0);
    secondsRef.current = 0;
    setError("");
    setStatus("Transcript cleared.");
  }

  async function copyTranscript() {
    if (!transcriptRef.current.trim()) {
      setError("There is no transcript to copy.");
      return;
    }

    try {
      await navigator.clipboard.writeText(transcriptRef.current);
      setStatus("Transcript copied.");
    } catch {
      setError("Clipboard access was denied.");
    }
  }

  function downloadTranscript() {
    if (!transcriptRef.current.trim()) {
      setError("There is no transcript to download.");
      return;
    }

    const blob = new Blob([transcriptRef.current], {
      type: "text/plain;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `interview-transcript-${Date.now()}.txt`;
    link.click();

    URL.revokeObjectURL(url);
    setStatus("Transcript downloaded.");
  }

  function saveTranscript() {
    if (shouldContinueRef.current) {
      setError("Stop recording before saving.");
      return;
    }

    if (!currentUserId) {
      setError("Please sign in before saving a transcript.");
      return;
    }

    if (!transcriptRef.current.trim()) {
      setError("Record something before saving.");
      return;
    }

    setIsSaving(true);

    try {
      const entry = {
        id: Date.now(),
        language,
        transcript: transcriptRef.current,
        duration: secondsRef.current,
        createdAt: new Date().toISOString(),
      };

      const updated = [entry, ...history];

      localStorage.setItem(
        getUserStorageKey(currentUserId),
        JSON.stringify(updated)
      );

      setHistory(updated);
      setStatus("Transcript saved.");
    } catch {
      setError("Could not save the transcript.");
    } finally {
      setIsSaving(false);
    }
  }

  function openTranscript(entry) {
    if (shouldContinueRef.current) stopRecording();

    transcriptRef.current = entry.transcript;
    setTranscript(entry.transcript);
    setInterimTranscript("");
    setLanguage(entry.language);
    setSeconds(entry.duration || 0);
    secondsRef.current = entry.duration || 0;

    setStatus("Saved transcript opened.");
  }

  function deleteTranscript(id) {
    const updated = history.filter((item) => item.id !== id);

    try {
      if (!currentUserId) throw new Error("No signed-in user found.");

      localStorage.setItem(
        getUserStorageKey(currentUserId),
        JSON.stringify(updated)
      );

      setHistory(updated);
      setStatus("Transcript deleted.");
    } catch {
      setError("Could not delete the transcript.");
    }
  }

  return (
    <div
      style={{
        background: theme.bg,
        color: theme.text,
        minHeight: "100%",
        width: "100%",
        maxWidth: "none",
        padding: "25px 30px",
        boxSizing: "border-box",
        transition: "background .2s ease, color .2s ease",
      }}
    >
      <style>{`
        .transcription-page select,
        .transcription-page textarea {
          background: ${theme.inputBg};
          color: ${theme.text};
          border: 1px solid ${theme.border};
        }
        .transcription-page button:focus-visible,
        .transcription-page select:focus-visible {
          outline: 2px solid ${theme.accent};
          outline-offset: 2px;
        }
        .transcription-page button:disabled {
          opacity: .55;
          cursor: not-allowed;
        }
      `}</style>

      <div
        className="transcription-page"
        style={{
          width: "100%",
          maxWidth: "none",
          margin: 0,
          boxSizing: "border-box",
        }}
      >
        <h1 style={{ marginTop: 0 }}>Practice Interview</h1>

        <p style={{ color: theme.subtext, marginBottom: 22 }}>
          Transcribe your interview using your device microphone and your
          browser's built-in speech recognition.
        </p>

        <section style={cardStyle}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 15,
            }}
          >
            <div>
              <h3>Live recording</h3>
              <p style={{ color: theme.subtext }}>
                Browser-based live speech recognition. No local Whisper server
                or screen sharing is used.
              </p>
            </div>

            <strong style={{ fontSize: 25 }}>{formatTime(seconds)}</strong>
          </div>

          <label htmlFor="transcription-language">Transcription language</label>

          <select
            id="transcription-language"
            value={language}
            disabled={isRecording}
            onChange={(event) => setLanguage(event.target.value)}
            style={{
              display: "block",
              width: "100%",
              maxWidth: 300,
              padding: 11,
              marginTop: 8,
              color: theme.text,
              background: theme.inputBg,
              border: `1px solid ${theme.border}`,
              borderRadius: 7,
            }}
          >
            {LANGUAGES.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>

          <div
            style={{
              display: "flex",
              gap: 10,
              flexWrap: "wrap",
              marginTop: 22,
            }}
          >
            {!isRecording ? (
              <button
                onClick={startRecording}
                disabled={authLoading || !currentUserId}
                style={greenButton(authLoading || !currentUserId)}
              >
                Start Recording
              </button>
            ) : (
              <button onClick={stopRecording} style={button("#b83232")}>
                Stop Recording
              </button>
            )}

            <button onClick={clearTranscript} style={secondaryButton()}>
              Clear
            </button>

            <button onClick={copyTranscript} style={secondaryButton()}>
              Copy
            </button>

            <button onClick={downloadTranscript} style={secondaryButton()}>
              Download
            </button>

            <button
              onClick={saveTranscript}
              disabled={
                authLoading || !currentUserId || isRecording || isSaving
              }
              style={button(
                "#11158e",
                authLoading || !currentUserId || isRecording || isSaving
              )}
            >
              {isSaving ? "Saving..." : "Save Transcript"}
            </button>
          </div>

          <p
            style={{
              color: error ? "#dc5555" : theme.subtext,
              marginTop: 18,
            }}
          >
            {error || status}
          </p>
        </section>

        <section style={cardStyle}>
          <h3>Transcript</h3>

          <div
            style={{
              minHeight: 280,
              maxHeight: 500,
              overflowY: "auto",
              padding: 15,
              whiteSpace: "pre-wrap",
              overflowWrap: "anywhere",
              lineHeight: 1.8,
              background: theme.inputBg,
              border: `1px solid ${theme.border}`,
              borderRadius: 8,
              boxSizing: "border-box",
              width: "100%",
            }}
          >
            {transcript || interimTranscript ? (
              <>
                {transcript}
                {transcript && interimTranscript ? " " : ""}
                <span style={{ color: theme.subtext }}>
                  {interimTranscript}
                </span>
              </>
            ) : (
              <span style={{ color: theme.faint }}>
                Your recognized speech will appear here...
              </span>
            )}
          </div>

          <small style={{ color: theme.subtext }}>
            Uses your browser's built-in speech recognition with the selected
            language. Chrome or Edge is recommended. Browser speech recognition
            availability and processing depend on the browser.
          </small>
        </section>

        <section style={cardStyle}>
          <h3>Saved Transcripts</h3>

          {history.length === 0 ? (
            <p style={{ color: theme.subtext }}>No saved transcripts yet.</p>
          ) : (
            history.map((entry) => (
              <div
                key={entry.id}
                style={{
                  padding: "14px 0",
                  borderBottom: `1px solid ${theme.border}`,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: 12,
                }}
              >
                <div style={{ flex: 1, minWidth: 200 }}>
                  <strong>{entry.language}</strong>

                  <p style={{ color: theme.subtext }}>
                    {new Date(entry.createdAt).toLocaleString()}
                    {" · "}
                    {formatTime(entry.duration || 0)}
                  </p>

                  <p>
                    {entry.transcript.slice(0, 160)}
                    {entry.transcript.length > 160 ? "..." : ""}
                  </p>
                </div>

                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <button
                    onClick={() => openTranscript(entry)}
                    style={button("#276b45")}
                  >
                    Open
                  </button>

                  <button
                    onClick={() => deleteTranscript(entry.id)}
                    style={secondaryButton()}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </section>
      </div>
    </div>
  );
}
