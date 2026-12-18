import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { supabase } from "../supabase";

function Report() {
  const { sessionId } = useParams();
  const { theme: t } = useTheme();
  const [session, setSession] = useState(null);

useEffect(() => {
  const fetchReport = async () => {
    const { data, error } = await supabase
      .from("sessions")
      .select("*")
      .eq("id", sessionId)
      .single();

    if (!error && data) {
      setSession(data);
    }
  };
  fetchReport();
}, [sessionId]);

  if (!session) {
    return (
      <div style={{ padding: "2.5rem", color: t.text }}>
        <p>Report loading or not found.</p>
        <Link to="/dashboard" style={{ color: "#7b5cff" }}>Back to Dashboard</Link>
      </div>
    );
  }

  const speechMetrics = session.speech_metrics;

  return (
    <div style={{ padding: "2.5rem", color: t.text, maxWidth: "800px", margin: "0 auto" }}>
      <Link to="/dashboard" style={{ color: "#7b5cff", fontSize: "0.85rem" }}>← Back to Dashboard</Link>
      <h1 style={{ marginTop: "0.5rem" }}>Session Report: {session.problem_title}</h1>
      <p style={{ color: t.subtext }}>{new Date(session.started_at || session.created_at).toLocaleString()}</p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", margin: "1.5rem 0" }}>
        <div style={{ background: t.cardBg, border: `1px solid ${t.border}`, padding: "1.5rem", borderRadius: "8px" }}>
          <h3 style={{ margin: 0, color: t.subtext }}>Coding Score</h3>
          <div style={{ fontSize: "2.5rem", fontWeight: "bold", color: "#7b5cff", marginTop: "0.5rem" }}>
            {session.scores?.coding_score || 0} / 100
          </div>
        </div>
        <div style={{ background: t.cardBg, border: `1px solid ${t.border}`, padding: "1.5rem", borderRadius: "8px" }}>
          <h3 style={{ margin: 0, color: t.subtext }}>Communication Score</h3>
          <div style={{ fontSize: "2.5rem", fontWeight: "bold", color: "#ff5ca8", marginTop: "0.5rem" }}>
            {session.scores?.communication_score || speechMetrics?.score || 80} / 100
          </div>
        </div>
      </div>

      <div style={{ background: t.cardBg, border: `1px solid ${t.border}`, padding: "1.5rem", borderRadius: "8px", marginBottom: "1.5rem" }}>
        <h3>Speech Metrics</h3>
        <p><strong>Pace:</strong> {speechMetrics?.wpm || 0} Words Per Minute</p>
        <p><strong>Filler Words Count:</strong> {speechMetrics?.fillerCount || 0}</p>
      </div>

      <div style={{ background: t.cardBg, border: `1px solid ${t.border}`, padding: "1.5rem", borderRadius: "8px" }}>
        <h3>Final Submitted Code</h3>
        <pre style={{ background: t.bg, border: `1px solid ${t.border}`, padding: "1rem", borderRadius: "6px", overflowX: "auto" }}>
          {session.final_code}
        </pre>
      </div>
    </div>
  );
}

export default Report;