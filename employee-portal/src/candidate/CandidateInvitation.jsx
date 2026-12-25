import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { supabase } from "../lib/supabase";
import "./CandidateInterview.css";

const API_BASE = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/$/, "");
const POLICY_VERSION = "assessment-processing-v1";

async function candidateApi(path, body) {
  const { data, error } = await supabase.auth.getSession();
  if (error) throw error;
  const token = data?.session?.access_token;
  if (!token) throw new Error("Sign in with the email address that received this invitation.");
  const response = await fetch(`${API_BASE}/api/v2${path}`, {
    method: body === undefined ? "GET" : "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body)
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(payload.error || "Could not process this invitation.");
  return payload;
}

export default function CandidateInvitation() {
  const { token } = useParams();
  const navigate = useNavigate();
  const [userEmail, setUserEmail] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [consent, setConsent] = useState(false);
  const [invitation, setInvitation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [working, setWorking] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    supabase.auth.getUser().then(({ data, error: authError }) => {
      if (!active) return;
      if (authError) setError(authError.message);
      setAuthenticated(Boolean(data?.user));
      setUserEmail(data?.user?.email || "");
    }).catch(e => active && setError(e.message)).finally(() => active && setLoading(false));
    return () => { active = false; };
  }, []);

  async function acceptInvitation() {
    setError("");
    setWorking(true);
    try {
      const result = await candidateApi("/invitations/accept", {
        token,
        policyVersion: POLICY_VERSION
      });
      setInvitation(result.invitation);
    } catch (e) {
      setError(e.message);
    } finally {
      setWorking(false);
    }
  }

  async function startInterview() {
    if (!invitation?.invitation_id) return;
    setError("");
    setWorking(true);
    try {
      const result = await candidateApi(`/invitations/${invitation.invitation_id}/start`, {});
      navigate(`/candidate/interview/${result.session.session_id}`);
    } catch (e) {
      setError(e.message);
    } finally {
      setWorking(false);
    }
  }

  if (loading) return <main className="cnc-candidate-page"><div className="cnc-candidate-card">Checking your invitation…</div></main>;

  return (
    <main className="cnc-candidate-page">
      <section className="cnc-candidate-card">
        <div className="cnc-candidate-brand">CRACKNCODE <span>INTELLIGENCE</span></div>
        <div className="cnc-candidate-kicker">CANDIDATE ASSESSMENT INVITATION</div>
        <h1>Your interview, built around the job.</h1>
        <p className="cnc-candidate-lede">You have been invited to complete a company-specific assessment. The interview uses voice as its primary interaction method, with live captions and a text response alternative.</p>

        {!authenticated ? (
          <div className="cnc-candidate-notice">
            <strong>Sign in to continue</strong>
            <p>Use the same email address that received this invitation. Your invitation link will remain available after you sign in.</p>
            <button className="cnc-candidate-primary" onClick={() => navigate(`/?redirect=${encodeURIComponent(`/candidate/invite/${token}`)}`)}>Go to sign in</button>
          </div>
        ) : invitation ? (
          <div className="cnc-candidate-ready">
            <div className="cnc-candidate-success-mark">✓</div>
            <h2>Invitation accepted</h2>
            <p>Signed in as <strong>{userEmail}</strong></p>
            <p>Your assessment consent has been recorded. You can start the interview when you are ready.</p>
            <button className="cnc-candidate-primary" disabled={working} onClick={startInterview}>{working ? "Starting interview…" : "Start interview"}</button>
          </div>
        ) : (
          <>
            <div className="cnc-candidate-steps">
              <div><span>01</span><strong>Review</strong><small>Understand the assessment process.</small></div>
              <div><span>02</span><strong>Consent</strong><small>Choose whether to participate.</small></div>
              <div><span>03</span><strong>Interview</strong><small>Speak or use the text alternative.</small></div>
            </div>
            <label className="cnc-candidate-consent">
              <input type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)} />
              <span>I agree to the processing of my interview responses and assessment evidence for this recruitment assessment. I understand that the company will review the assessment and that AI outputs do not make the final hiring decision.</span>
            </label>
            <button className="cnc-candidate-primary" disabled={!consent || working} onClick={acceptInvitation}>{working ? "Accepting…" : "Accept invitation and continue"}</button>
          </>
        )}

        {error && <div className="cnc-candidate-error" role="alert">{error}</div>}
        <p className="cnc-candidate-footnote">Your personal practice history is not shared with this employer. You can stop the assessment at any time; the company may be notified that the session was not completed.</p>
      </section>
    </main>
  );
}
