import React, { useCallback, useEffect, useMemo, useState } from "react";
import { supabase } from "../../supabase";
import "./EnterpriseWorkspace.css";

const API_BASE = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/$/, "");

async function apiRequest(path, options = {}) {
  const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
  if (sessionError) throw sessionError;
  const accessToken = sessionData?.session?.access_token;
  if (!accessToken) throw new Error("Please sign in before opening the enterprise workspace.");

  const response = await fetch(`${API_BASE}/api/v2${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
      ...(options.headers || {})
    }
  });

  const raw = await response.text();
  let payload = {};
  if (raw) {
    try { payload = JSON.parse(raw); } catch { payload = { error: raw }; }
  }
  if (!response.ok) {
    throw new Error(payload.error || `Request failed with status ${response.status}.`);
  }
  return payload;
}

const IMPORTANCE_OPTIONS = ["critical", "high", "medium", "low"];

function ReviewItem({ item, organizationId, onReviewed }) {
  const [status, setStatus] = useState("partial");
  const [level, setLevel] = useState(2);
  const [confidence, setConfidence] = useState(0.8);
  const [summary, setSummary] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function submitReview(event) {
    event.preventDefault();
    setError("");
    setSaving(true);
    try {
      await apiRequest(`/organizations/${organizationId}/interviews/${item.sessionId}/turns/${item.turn.id}/review`, {
        method: "POST",
        body: JSON.stringify({
          status,
          proficiencyLevel: status === "insufficient" ? null : Number(level),
          confidence: Number(confidence),
          summary,
          supportingExcerpt: item.turn.response_text
        })
      });
      await onReviewed();
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <article className="cnc-review-card">
      <div className="cnc-review-top">
        <div><strong>{item.candidateEmail || item.candidateUserId}</strong><small>{item.jobTitle} · {item.turn.competency_code?.replaceAll("_"," ")}</small></div>
        <span>Turn {item.turn.turn_number}</span>
      </div>
      <div className="cnc-review-question"><b>Question</b><p>{item.turn.prompt}</p></div>
      <div className="cnc-review-answer"><b>Candidate response</b><p>{item.turn.response_text}</p></div>
      <small className="cnc-review-meta">Transcript confidence: {item.turn.transcript_confidence == null ? "Not provided" : `${Math.round(item.turn.transcript_confidence * 100)}%`}</small>
      <form onSubmit={submitReview} className="cnc-review-form">
        <div className="cnc-two-fields">
          <label>Evidence status
            <select value={status} onChange={e=>setStatus(e.target.value)}>
              <option value="insufficient">Insufficient evidence</option>
              <option value="partial">Partially demonstrated</option>
              <option value="demonstrated">Demonstrated</option>
              <option value="not_demonstrated">Not demonstrated</option>
            </select>
          </label>
          <label>Proficiency level
            <select value={level} disabled={status === "insufficient"} onChange={e=>setLevel(Number(e.target.value))}>
              <option value={1}>1 · Foundational</option>
              <option value={2}>2 · Developing</option>
              <option value={3}>3 · Meets role</option>
              <option value={4}>4 · Advanced</option>
            </select>
          </label>
        </div>
        <label>Evidence summary
          <textarea value={summary} onChange={e=>setSummary(e.target.value)} rows={3} maxLength={2000} placeholder="Describe what the candidate demonstrated, with specific supporting details." required/>
        </label>
        <label>Reviewer confidence
          <select value={confidence} onChange={e=>setConfidence(Number(e.target.value))}>
            <option value={0.5}>50% · Low</option>
            <option value={0.65}>65%</option>
            <option value={0.8}>80% · Moderate</option>
            <option value={0.9}>90% · High</option>
            <option value={0.98}>98% · Very high</option>
          </select>
        </label>
        {error && <div className="cnc-alert cnc-alert-error">{error}</div>}
        <button className="cnc-primary-button" disabled={saving || !summary.trim()}>{saving ? "Saving evidence…" : "Save evidence & release next question"}</button>
      </form>
    </article>
  );
}

function SimulationReviewItem({ item, organizationId, onReviewed }) {
  const [status, setStatus] = useState("partial");
  const [level, setLevel] = useState(2);
  const [confidence, setConfidence] = useState(0.8);
  const [summary, setSummary] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function submitReview(event) {
    event.preventDefault();
    setError("");
    setSaving(true);
    try {
      await apiRequest(`/organizations/${organizationId}/simulation-reviews/${item.id}`, {
        method: "POST",
        body: JSON.stringify({
          status,
          proficiencyLevel: status === "insufficient" ? null : Number(level),
          confidence: Number(confidence),
          summary,
          supportingExcerpt: item.response?.response || ""
        })
      });
      await onReviewed();
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <article className="cnc-review-card">
      <div className="cnc-review-top">
        <div><strong>{item.candidateEmail || item.candidate_user_id}</strong><small>{item.jobTitle} · {item.simulation?.competency?.name || "Work simulation"}</small></div>
        <span>Practical task</span>
      </div>
      <div className="cnc-review-question"><b>{item.simulation?.title}</b><p>{item.simulation?.work_type?.replaceAll("_"," ")}</p></div>
      <div className="cnc-review-answer"><b>Candidate work sample</b><p>{item.response?.response || "No response text was stored."}</p></div>
      <small className="cnc-review-meta">Submitted {new Date(item.submitted_at).toLocaleString()}</small>
      <form onSubmit={submitReview} className="cnc-review-form">
        <div className="cnc-two-fields">
          <label>Evidence status
            <select value={status} onChange={e=>setStatus(e.target.value)}>
              <option value="insufficient">Insufficient evidence</option>
              <option value="partial">Partially demonstrated</option>
              <option value="demonstrated">Demonstrated</option>
              <option value="not_demonstrated">Not demonstrated</option>
            </select>
          </label>
          <label>Proficiency level
            <select value={level} disabled={status === "insufficient"} onChange={e=>setLevel(Number(e.target.value))}>
              <option value={1}>1 · Foundational</option>
              <option value={2}>2 · Developing</option>
              <option value={3}>3 · Meets role</option>
              <option value={4}>4 · Advanced</option>
            </select>
          </label>
        </div>
        <label>Evidence summary
          <textarea value={summary} onChange={e=>setSummary(e.target.value)} rows={3} maxLength={2000} placeholder="Evaluate the candidate's analysis, deliverables, assumptions and validation plan." required/>
        </label>
        <label>Reviewer confidence
          <select value={confidence} onChange={e=>setConfidence(Number(e.target.value))}>
            <option value={0.5}>50% · Low</option>
            <option value={0.65}>65%</option>
            <option value={0.8}>80% · Moderate</option>
            <option value={0.9}>90% · High</option>
            <option value={0.98}>98% · Very high</option>
          </select>
        </label>
        {error && <div className="cnc-alert cnc-alert-error">{error}</div>}
        <button className="cnc-primary-button" disabled={saving || !summary.trim()}>{saving ? "Saving evidence…" : "Save work-sample evidence"}</button>
      </form>
    </article>
  );
}

export default function EnterpriseWorkspace() {
  const [organizations, setOrganizations] = useState([]);
  const [selectedOrgId, setSelectedOrgId] = useState("");
  const [organizationName, setOrganizationName] = useState("");
  const [jobs, setJobs] = useState([]);
  const [reviewQueue, setReviewQueue] = useState([]);
  const [simulationReviews, setSimulationReviews] = useState([]);
  const [invitations, setInvitations] = useState([]);
  const [interviews, setInterviews] = useState([]);
  const [inviteJobId, setInviteJobId] = useState("");
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteUrl, setInviteUrl] = useState("");
  const [title, setTitle] = useState("");
  const [jobFamily, setJobFamily] = useState("technology");
  const [seniority, setSeniority] = useState("entry");
  const [description, setDescription] = useState("");
  const [timeBudget, setTimeBudget] = useState(45);
  const [blueprint, setBlueprint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [working, setWorking] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const selectedOrganization = useMemo(
    () => organizations.find(item => item.id === selectedOrgId) || null,
    [organizations, selectedOrgId]
  );

  const loadOrganizations = useCallback(async () => {
    const result = await apiRequest("/organizations");
    const items = result.organizations || [];
    setOrganizations(items);
    setSelectedOrgId(current => items.some(item => item.id === current) ? current : (items[0]?.id || ""));
    if (!items.length) setJobs([]);
  }, []);

  const loadJobs = useCallback(async (orgId) => {
    if (!orgId) {
      setJobs([]);
      return;
    }
    const result = await apiRequest(`/organizations/${orgId}/jobs`);
    setJobs(result.jobs || []);
  }, []);

  const loadReviewQueue = useCallback(async (orgId) => {
    if (!orgId) {
      setReviewQueue([]);
      return;
    }
    const result = await apiRequest(`/organizations/${orgId}/review-queue`);
    setReviewQueue(result.reviews || []);
  }, []);

  const loadSimulationReviews = useCallback(async (orgId) => {
    if (!orgId) {
      setSimulationReviews([]);
      return;
    }
    const result = await apiRequest(`/organizations/${orgId}/simulation-reviews`);
    setSimulationReviews(result.reviews || []);
  }, []);

  const loadPipeline = useCallback(async (orgId) => {
    if (!orgId) {
      setInvitations([]);
      setInterviews([]);
      return;
    }
    const [invitationResult, interviewResult] = await Promise.all([
      apiRequest(`/organizations/${orgId}/invitations`),
      apiRequest(`/organizations/${orgId}/interviews`)
    ]);
    setInvitations(invitationResult.invitations || []);
    setInterviews(interviewResult.interviews || []);
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        await loadOrganizations();
      } catch (e) {
        if (active) setError(e.message || "Could not load the enterprise workspace.");
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => { active = false; };
  }, [loadOrganizations]);

  useEffect(() => {
    if (!selectedOrgId) return;
    loadJobs(selectedOrgId).catch(e => setError(e.message || "Could not load jobs."));
    loadPipeline(selectedOrgId).catch(e => setError(e.message || "Could not load hiring pipeline."));
    if (["owner","admin","hiring_manager","reviewer"].includes(selectedOrganization?.role)) {
      loadReviewQueue(selectedOrgId).catch(e => setError(e.message || "Could not load the reviewer queue."));
      loadSimulationReviews(selectedOrgId).catch(e => setError(e.message || "Could not load work-sample reviews."));
    } else {
      setReviewQueue([]);
      setSimulationReviews([]);
    }
  }, [selectedOrgId, loadJobs, loadReviewQueue, loadPipeline, loadSimulationReviews, selectedOrganization?.role]);

  async function createOrganization(event) {
    event.preventDefault();
    setError("");
    setNotice("");
    setWorking(true);
    try {
      await apiRequest("/organizations", {
        method: "POST",
        body: JSON.stringify({ name: organizationName })
      });
      setOrganizationName("");
      await loadOrganizations();
      setNotice("Company workspace created. You are its owner.");
    } catch (e) {
      setError(e.message);
    } finally {
      setWorking(false);
    }
  }

  async function analyseJob(event) {
    event.preventDefault();
    setError("");
    setNotice("");
    setBlueprint(null);
    if (!selectedOrgId) {
      setError("Create or select a company workspace first.");
      return;
    }
    setWorking(true);
    try {
      const result = await apiRequest(`/organizations/${selectedOrgId}/blueprints/analyze`, {
        method: "POST",
        body: JSON.stringify({ title, description, jobFamily, seniority })
      });
      setBlueprint(result.blueprint);
      setNotice("Draft blueprint generated. Review every competency before saving.");
    } catch (e) {
      setError(e.message);
    } finally {
      setWorking(false);
    }
  }

  function updateCompetency(index, patch) {
    setBlueprint(current => ({
      ...current,
      competencies: current.competencies.map((item, i) => i === index ? { ...item, ...patch } : item)
    }));
  }

  function removeCompetency(index) {
    setBlueprint(current => ({
      ...current,
      competencies: current.competencies.filter((_, i) => i !== index)
    }));
  }

  async function saveJob() {
    setError("");
    setNotice("");
    if (!blueprint?.competencies?.length) {
      setError("Keep at least one competency in the assessment blueprint.");
      return;
    }
    setWorking(true);
    try {
      const result = await apiRequest(`/organizations/${selectedOrgId}/jobs`, {
        method: "POST",
        body: JSON.stringify({
          title,
          description,
          jobFamily,
          seniority,
          timeBudgetSeconds: Number(timeBudget) * 60,
          competencies: blueprint.competencies
        })
      });
      setBlueprint(null);
      setTitle("");
      setDescription("");
      await loadJobs(selectedOrgId);
      setNotice(`Job and draft blueprint created. Job ID: ${result.result?.job_id || "created"}`);
    } catch (e) {
      setError(e.message);
    } finally {
      setWorking(false);
    }
  }

  async function createInvitation(jobId) {
    setError("");
    setNotice("");
    setInviteUrl("");
    setWorking(true);
    try {
      const result = await apiRequest(`/organizations/${selectedOrgId}/jobs/${jobId}/invitations`, {
        method: "POST",
        body: JSON.stringify({ email: inviteEmail })
      });
      setInviteUrl(result.inviteUrl);
      setInviteEmail("");
      setNotice(`Invitation created for ${result.candidateEmail}. Copy the secure link and send it to the candidate.`);
    } catch (e) {
      setError(e.message);
    } finally {
      setWorking(false);
    }
  }

  async function copyInviteLink() {
    try {
      await navigator.clipboard.writeText(inviteUrl);
      setNotice("Candidate invitation link copied.");
    } catch {
      setError("Clipboard access was denied. Select and copy the invitation link manually.");
    }
  }

  async function refreshReviewQueue() {
    await Promise.all([
      loadReviewQueue(selectedOrgId),
      loadSimulationReviews(selectedOrgId)
    ]);
    setNotice("Evidence review saved. The candidate's competency evidence has been updated.");
  }

  async function generateReport(sessionId) {
    setError("");
    setNotice("");
    setWorking(true);
    try {
      const result = await apiRequest(`/organizations/${selectedOrgId}/interviews/${sessionId}/report/generate`, {
        method: "POST",
        body: "{}"
      });
      await loadPipeline(selectedOrgId);
      setNotice(`Evidence report generated as draft: ${result.report?.report_id || "ready for review"}.`);
    } catch (e) {
      setError(e.message);
    } finally {
      setWorking(false);
    }
  }

  async function reviewReport(reportId) {
    setError("");
    setNotice("");
    setWorking(true);
    try {
      await apiRequest(`/organizations/${selectedOrgId}/reports/${reportId}/review`, {
        method: "POST",
        body: "{}"
      });
      await loadPipeline(selectedOrgId);
      setNotice("Report reviewed. A hiring manager can now release it to the candidate.");
    } catch (e) {
      setError(e.message);
    } finally {
      setWorking(false);
    }
  }

  async function releaseReport(reportId) {
    setError("");
    setNotice("");
    setWorking(true);
    try {
      await apiRequest(`/organizations/${selectedOrgId}/reports/${reportId}/release`, {
        method: "POST",
        body: "{}"
      });
      await loadPipeline(selectedOrgId);
      setNotice("Evidence report released to the candidate.");
    } catch (e) {
      setError(e.message);
    } finally {
      setWorking(false);
    }
  }

  async function approveBlueprint(blueprintId) {
    setError("");
    setNotice("");
    setWorking(true);
    try {
      await apiRequest(`/blueprints/${blueprintId}/approve`, { method: "POST", body: "{}" });
      await loadJobs(selectedOrgId);
      setNotice("Blueprint approved. It is now the assessment contract for this job.");
    } catch (e) {
      setError(e.message);
    } finally {
      setWorking(false);
    }
  }

  if (loading) {
    return <main className="cnc-enterprise"><div className="cnc-loading">Loading company workspace…</div></main>;
  }

  return (
    <main className="cnc-enterprise">
      <header className="cnc-enterprise-header">
        <div>
          <div className="cnc-eyebrow">CRACKNCODE INTELLIGENCE · ENTERPRISE</div>
          <h1>Hiring workspace</h1>
          <p>Define the role first. Then assess candidates against a company-approved blueprint.</p>
        </div>
        <div className="cnc-enterprise-pill"><span /> Foundation preview</div>
      </header>

      {error && <div className="cnc-alert cnc-alert-error" role="alert">{error}</div>}
      {notice && <div className="cnc-alert cnc-alert-success" role="status">{notice}</div>}

      {!organizations.length ? (
        <section className="cnc-panel cnc-org-create">
          <div className="cnc-section-number">01 / COMPANY SETUP</div>
          <h2>Create your company workspace</h2>
          <p>Your organisation is the tenant boundary for jobs, candidate assessments, team members and reports.</p>
          <form onSubmit={createOrganization} className="cnc-form-row">
            <label>
              Company or organisation name
              <input value={organizationName} onChange={e => setOrganizationName(e.target.value)} placeholder="e.g. ABC Technologies" minLength={2} maxLength={120} required />
            </label>
            <button className="cnc-primary-button" disabled={working}>{working ? "Creating…" : "Create workspace"}</button>
          </form>
        </section>
      ) : (
        <>
          <section className="cnc-org-bar">
            <div>
              <span className="cnc-label">ACTIVE ORGANISATION</span>
              <strong>{selectedOrganization?.name || "Select an organisation"}</strong>
              <small>{selectedOrganization?.role ? `Your role: ${selectedOrganization.role.replace("_", " ")}` : ""}</small>
            </div>
            <select aria-label="Select organisation" value={selectedOrgId} onChange={e => { setSelectedOrgId(e.target.value); setBlueprint(null); }}>
              {organizations.map(org => <option key={org.id} value={org.id}>{org.name}</option>)}
            </select>
          </section>

          <div className="cnc-enterprise-grid">
            <section className="cnc-panel cnc-job-form">
              <div className="cnc-section-number">01 / DEFINE A ROLE</div>
              <h2>Create a job requisition</h2>
              <p>Paste the role description. The analyser proposes a starter competency blueprint that your hiring team must review.</p>
              <form onSubmit={analyseJob}>
                <label>
                  Job title
                  <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Junior Software Engineer" required minLength={2} maxLength={160} />
                </label>
                <div className="cnc-two-fields">
                  <label>
                    Job family
                    <select value={jobFamily} onChange={e => setJobFamily(e.target.value)}>
                      <option value="technology">Technology</option>
                      <option value="business">Business</option>
                    </select>
                  </label>
                  <label>
                    Seniority
                    <select value={seniority} onChange={e => setSeniority(e.target.value)}>
                      <option value="intern">Intern</option>
                      <option value="entry">Entry / Fresher</option>
                      <option value="junior">Junior</option>
                      <option value="mid">Mid-level</option>
                      <option value="senior">Senior</option>
                      <option value="lead">Lead</option>
                      <option value="executive">Executive</option>
                    </select>
                  </label>
                </div>
                <label>
                  Job description
                  <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Describe responsibilities, required skills, tools, expected outcomes and collaboration..." rows={9} minLength={40} maxLength={30000} required />
                  <small>{description.length.toLocaleString()} / 30,000 characters</small>
                </label>
                <label>
                  Interview time budget
                  <select value={timeBudget} onChange={e => setTimeBudget(Number(e.target.value))}>
                    <option value={30}>30 minutes</option>
                    <option value={45}>45 minutes</option>
                    <option value={60}>60 minutes</option>
                    <option value={75}>75 minutes</option>
                    <option value={90}>90 minutes</option>
                  </select>
                </label>
                <button className="cnc-primary-button" type="submit" disabled={working || !selectedOrgId}>
                  {working ? "Analysing role…" : "Analyse job & build blueprint"}
                </button>
              </form>
            </section>

            <section className="cnc-panel cnc-jobs-panel">
              <div className="cnc-section-number">02 / ACTIVE REQUISITIONS</div>
              <h2>Your jobs</h2>
              {jobs.length === 0 ? (
                <div className="cnc-empty-state">
                  <span>＋</span>
                  <strong>No jobs created yet</strong>
                  <p>Your approved role blueprints and hiring campaigns will appear here.</p>
                </div>
              ) : (
                <div className="cnc-job-list">
                  {jobs.map(job => {
                    const blueprintItem = (job.blueprints || []).slice().sort((a,b) => b.version - a.version)[0];
                    return (
                      <article className="cnc-job-card" key={job.id}>
                        <div className="cnc-job-card-top">
                          <span className="cnc-family-tag">{job.job_family}</span>
                          <span className={`cnc-status-tag ${blueprintItem?.status === "approved" ? "is-approved" : ""}`}>{blueprintItem?.status || job.status}</span>
                        </div>
                        <h3>{job.title}</h3>
                        <p>{job.seniority} · {blueprintItem ? `Blueprint v${blueprintItem.version}` : "No blueprint"}</p>
                        {blueprintItem?.status === "draft" && (
                          <button className="cnc-secondary-button" onClick={() => approveBlueprint(blueprintItem.id)} disabled={working || !["owner","admin","hiring_manager"].includes(selectedOrganization?.role)}>
                            Review complete — approve blueprint
                          </button>
                        )}
                        {blueprintItem?.status === "approved" && (
                          <div className="cnc-invite-box">
                            <small className="cnc-approved-note">Approved assessment blueprint</small>
                            <button className="cnc-secondary-button" onClick={() => { setInviteJobId(inviteJobId === job.id ? "" : job.id); setInviteUrl(""); }}>
                              {inviteJobId === job.id ? "Close invitation" : "Invite candidate"}
                            </button>
                            {inviteJobId === job.id && (
                              <form className="cnc-invite-form" onSubmit={e=>{e.preventDefault();createInvitation(job.id);}}>
                                <label>Candidate email
                                  <input type="email" required value={inviteEmail} onChange={e=>setInviteEmail(e.target.value)} placeholder="candidate@example.com"/>
                                </label>
                                <button className="cnc-primary-button" disabled={working}>{working ? "Creating link…" : "Create secure invitation link"}</button>
                                {inviteUrl && <div className="cnc-invite-link"><input readOnly value={inviteUrl}/><button type="button" className="cnc-secondary-button" onClick={copyInviteLink}>Copy</button></div>}
                              </form>
                            )}
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          </div>
          <section className="cnc-panel cnc-pipeline-panel">
            <div className="cnc-section-number">04 / CANDIDATE PIPELINE</div>
            <h2>Invitations and interviews</h2>
            <p>Track invitation acceptance, assessment progress and evidence-report release for this organisation.</p>
            <div className="cnc-pipeline-grid">
              <div className="cnc-pipeline-column">
                <h3>Candidate invitations</h3>
                {!invitations.length ? <p className="cnc-pipeline-empty">No invitations have been sent.</p> : invitations.map(item => {
                  const job = jobs.find(j => j.id === item.job_id);
                  return (
                    <article className="cnc-pipeline-item" key={item.id}>
                      <strong>{item.candidate_email}</strong>
                      <span>{job?.title || "Job requisition"}</span>
                      <small>Expires {new Date(item.expires_at).toLocaleDateString()}</small>
                      <span className={`cnc-pipeline-status status-${item.status}`}>{item.status.replaceAll("_"," ")}</span>
                    </article>
                  );
                })}
              </div>
              <div className="cnc-pipeline-column">
                <h3>Interview activity and reports</h3>
                {!interviews.length ? <p className="cnc-pipeline-empty">Candidate interviews will appear here.</p> : interviews.map(item => (
                  <article className="cnc-pipeline-item" key={item.id}>
                    <strong>{item.candidateEmail || "Candidate account"}</strong>
                    <span>{item.job?.title || "Job assessment"} · {item.status.replaceAll("_"," ")}</span>
                    <small>{item.completed_at ? `Completed ${new Date(item.completed_at).toLocaleString()}` : `Started ${new Date(item.started_at).toLocaleString()}`}</small>
                    {item.status === "completed" && !item.report && (
                      <button className="cnc-secondary-button" disabled={working || !["owner","admin","hiring_manager","reviewer"].includes(selectedOrganization?.role)} onClick={()=>generateReport(item.id)}>Generate evidence report</button>
                    )}
                    {item.report && (
                      <div className="cnc-report-actions">
                        <span className={`cnc-pipeline-status status-${item.report.status}`}>{item.report.status} report</span>
                        {item.report.status === "draft" && <button className="cnc-secondary-button" disabled={working || !["owner","admin","hiring_manager","reviewer"].includes(selectedOrganization?.role)} onClick={()=>reviewReport(item.report.id)}>Mark report reviewed</button>}
                        {item.report.status === "reviewed" && <button className="cnc-primary-button" disabled={working || !["owner","admin","hiring_manager"].includes(selectedOrganization?.role)} onClick={()=>releaseReport(item.report.id)}>Release to candidate</button>}
                        {item.report.status === "released" && <small className="cnc-approved-note">Candidate can now view the report.</small>}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="cnc-panel cnc-review-queue-panel">
            <div className="cnc-section-number">03 / EVIDENCE REVIEW</div>
            <h2>Candidate responses awaiting review</h2>
            <p>Validate evidence against the approved rubric. Saving a review allows the adaptive controller to choose the candidate's next question.</p>
            {!reviewQueue.length ? (
              <div className="cnc-empty-state"><span>✓</span><strong>No responses awaiting review</strong><p>Candidate answers will appear here after they submit an interview response.</p></div>
            ) : (
              <div className="cnc-review-list">
                {reviewQueue.map(item => <ReviewItem key={item.turn.id} item={item} organizationId={selectedOrgId} onReviewed={refreshReviewQueue}/>)}
              </div>
            )}
          </section>
          <section className="cnc-panel cnc-review-queue-panel">
            <div className="cnc-section-number">04 / PRACTICAL WORK-SAMPLE REVIEW</div>
            <h2>Work samples awaiting review</h2>
            <p>Assess the candidate's role-specific task against the linked competency. Saving evidence feeds the same adaptive competency model used by the voice interview.</p>
            {!simulationReviews.length ? (
              <div className="cnc-empty-state"><span>✓</span><strong>No work samples awaiting review</strong><p>Submitted practical tasks will appear here.</p></div>
            ) : (
              <div className="cnc-review-list">
                {simulationReviews.map(item => <SimulationReviewItem key={item.id} item={item} organizationId={selectedOrgId} onReviewed={refreshReviewQueue}/>)}
              </div>
            )}
          </section>
        </>
      )}

      {blueprint && (
        <section className="cnc-panel cnc-blueprint-panel">
          <div className="cnc-blueprint-heading">
            <div>
              <div className="cnc-section-number">03 / REVIEW BEFORE SAVING</div>
              <h2>Proposed assessment blueprint</h2>
              <p>{blueprint.jobTitle} · {blueprint.jobFamily} · {blueprint.seniority}</p>
            </div>
            <span className="cnc-draft-label">DRAFT · HUMAN APPROVAL REQUIRED</span>
          </div>
          <div className="cnc-warning-note">This first analyser uses transparent role and keyword templates. Review the competencies, importance and evidence criteria; it is not an AI-verified assessment.</div>
          <div className="cnc-competency-grid">
            {blueprint.competencies.map((item, index) => (
              <article className="cnc-competency-card" key={item.code}>
                <div className="cnc-competency-card-top">
                  <span className="cnc-code-tag">{item.code}</span>
                  <button type="button" className="cnc-remove-button" onClick={() => removeCompetency(index)} aria-label={`Remove ${item.name}`}>×</button>
                </div>
                <h3>{item.name}</h3>
                <div className="cnc-two-fields">
                  <label>
                    Importance
                    <select value={item.importance} onChange={e => updateCompetency(index,{importance:e.target.value})}>
                      {IMPORTANCE_OPTIONS.map(value => <option key={value} value={value}>{value}</option>)}
                    </select>
                  </label>
                  <label>
                    Minimum level
                    <select value={item.minimumLevel} onChange={e => updateCompetency(index,{minimumLevel:Number(e.target.value)})}>
                      <option value={1}>1 · Foundational</option>
                      <option value={2}>2 · Developing</option>
                      <option value={3}>3 · Meets role</option>
                      <option value={4}>4 · Advanced</option>
                    </select>
                  </label>
                </div>
                <p className="cnc-evidence-label">Evidence criteria</p>
                <ul>{(item.evidenceCriteria || []).slice(0,4).map((criterion,i)=><li key={i}>{criterion}</li>)}</ul>
                <div className="cnc-method-tags">{(item.assessmentMethods || []).map(method=><span key={method}>{method}</span>)}</div>
              </article>
            ))}
          </div>
          <div className="cnc-blueprint-footer">
            <span>{blueprint.competencies.length} competencies · Weights are initial suggestions</span>
            <button className="cnc-primary-button" onClick={saveJob} disabled={working || !blueprint.competencies.length}>
              {working ? "Saving…" : "Save job & draft blueprint"}
            </button>
          </div>
        </section>
      )}
    </main>
  );
}
