const express = require("express");
const crypto = require("crypto");
const { selectNextAction, validateControllerAction } = require("../domain/adaptive-interview");
const requireSupabaseUser = require("../middleware/requireSupabaseUser");
const { createSupabaseRestClient } = require("../infra/supabase-rest");
const { analyseJobDescription, validateBlueprint } = require("../domain/job-blueprint");

const router = express.Router();
router.use(requireSupabaseUser);

function slugify(value) {
  return String(value || "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

function clientFor(req) {
  return createSupabaseRestClient(req.supabaseAccessToken);
}

async function requireOrgRole(req, roles) {
  const client = clientFor(req);
  const rows = await client.select("cnc_organization_members", {
    select: "role",
    organization_id: "eq." + req.params.organizationId,
    user_id: "eq." + req.supabaseUser.id,
    limit: "1"
  });
  const role = rows && rows[0] ? rows[0].role : null;
  if (!role || !roles.includes(role)) {
    const error = new Error("You do not have permission to manage this organisation.");
    error.status = 403;
    throw error;
  }
  return client;
}

router.get("/me", (req, res) => {
  res.json({
    user: {
      id: req.supabaseUser.id,
      email: req.supabaseUser.email || null,
      createdAt: req.supabaseUser.created_at || null
    }
  });
});

router.get("/competencies", async (req, res, next) => {
  try {
    const rows = await clientFor(req).select("cnc_competency_definitions", {
      select: "id,code,name,job_family,description",
      active: "eq.true",
      order: "job_family.asc,name.asc"
    });
    res.json({ competencies: rows || [] });
  } catch (error) { next(error); }
});

router.get("/organizations", async (req, res, next) => {
  try {
    const client = clientFor(req);
    const memberships = await client.select("cnc_organization_members", {
      select: "organization_id,role",
      user_id: "eq." + req.supabaseUser.id
    });
    const organizations = await Promise.all((memberships || []).map(async membership => {
      const rows = await client.select("cnc_organizations", {
        select: "id,name,slug,created_at",
        id: "eq." + membership.organization_id,
        limit: "1"
      });
      return rows && rows[0] ? { ...rows[0], role: membership.role } : null;
    }));
    res.json({ organizations: organizations.filter(Boolean) });
  } catch (error) { next(error); }
});

router.post("/organizations", async (req, res, next) => {
  try {
    const name = String(req.body?.name || "").trim();
    if (name.length < 2 || name.length > 120) {
      return res.status(400).json({ error: "Organisation name must be 2–120 characters." });
    }
    const baseSlug = slugify(name);
    if (baseSlug.length < 3) return res.status(400).json({ error: "Please use a more descriptive organisation name." });
    const slug = baseSlug + "-" + crypto.randomBytes(3).toString("hex");

    const id = await clientFor(req).rpc("cnc_create_organization", {
      p_name: name,
      p_slug: slug
    });
    res.status(201).json({ organization: { id, name, slug, role: "owner" } });
  } catch (error) { next(error); }
});

router.post("/organizations/:organizationId/blueprints/analyze", async (req, res, next) => {
  try {
    await requireOrgRole(req, ["owner","admin","recruiter","hiring_manager"]);
    const blueprint = analyseJobDescription({
      title: req.body?.title,
      description: req.body?.description,
      jobFamily: req.body?.jobFamily,
      seniority: req.body?.seniority || "entry"
    });
    res.json({ blueprint });
  } catch (error) { next(error); }
});

router.get("/organizations/:organizationId/jobs", async (req, res, next) => {
  try {
    await requireOrgRole(req, ["owner","admin","recruiter","hiring_manager","reviewer","auditor"]);
    const jobs = await clientFor(req).select("cnc_job_requisitions", {
      select: "id,title,job_family,seniority,status,created_at,updated_at,blueprints:cnc_job_blueprints(id,version,status,time_budget_seconds,created_at)",
      organization_id: "eq." + req.params.organizationId,
      order: "created_at.desc"
    });
    res.json({ jobs: jobs || [] });
  } catch (error) { next(error); }
});

router.post("/organizations/:organizationId/jobs", async (req, res, next) => {
  try {
    const client = await requireOrgRole(req, ["owner","admin","recruiter","hiring_manager"]);
    const title = String(req.body?.title || "").trim();
    const description = String(req.body?.description || "").trim();
    const jobFamily = req.body?.jobFamily;
    const seniority = req.body?.seniority || "entry";
    const timeBudgetSeconds = Number(req.body?.timeBudgetSeconds || 2700);
    const employmentType = req.body?.employmentType || "full_time";
    const location = String(req.body?.location || "").trim();

    if (title.length < 2 || title.length > 160) return res.status(400).json({ error: "Job title must be 2–160 characters." });
    if (description.length < 40 || description.length > 30000) return res.status(400).json({ error: "Job description must be 40–30,000 characters." });
    if (!["technology","business"].includes(jobFamily)) return res.status(400).json({ error: "Job family must be technology or business." });
    if (!Number.isInteger(timeBudgetSeconds) || timeBudgetSeconds < 300 || timeBudgetSeconds > 10800) return res.status(400).json({ error: "Interview time budget must be 5–180 minutes." });

    if (!["full_time","part_time","contract","internship","temporary"].includes(employmentType)) {
      return res.status(400).json({ error: "Unsupported employment type." });
    }
    const competencies = validateBlueprint({ competencies: req.body?.competencies });
    const result = await client.rpc("cnc_create_job_with_blueprint", {
      p_organization_id: req.params.organizationId,
      p_title: title,
      p_job_family: jobFamily,
      p_description: description,
      p_seniority: seniority,
      p_time_budget_seconds: timeBudgetSeconds,
      p_competencies: competencies
    });
    const jobId = result?.job_id;
    if (jobId) {
      await client.request("cnc_job_requisitions", {
        method: "PATCH",
        query: {
          id: "eq." + jobId,
          organization_id: "eq." + req.params.organizationId
        },
        body: {
          employment_type: employmentType,
          location: location || null,
          updated_at: new Date().toISOString()
        },
        prefer: "return=minimal"
      });
    }
    res.status(201).json({ result });
  } catch (error) { next(error); }
});

router.post("/blueprints/:blueprintId/approve", async (req, res, next) => {
  try {
    const result = await clientFor(req).rpc("cnc_approve_blueprint", {
      p_blueprint_id: req.params.blueprintId
    });
    res.json({ result });
  } catch (error) { next(error); }
});



router.post("/organizations/:organizationId/jobs/:jobId/invitations", async (req, res, next) => {
  try {
    const client = await requireOrgRole(req, ["owner","admin","recruiter","hiring_manager"]);
    const email = String(req.body?.email || "").trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
      return res.status(400).json({ error: "Enter a valid candidate email address." });
    }

    const jobs = await client.select("cnc_job_requisitions", {
      select: "id,organization_id,title",
      id: "eq." + req.params.jobId,
      organization_id: "eq." + req.params.organizationId,
      limit: "1"
    });
    if (!jobs?.length) return res.status(404).json({ error: "Job requisition not found." });

    const blueprints = await client.select("cnc_job_blueprints", {
      select: "id,version,status",
      job_id: "eq." + req.params.jobId,
      status: "eq.approved",
      order: "version.desc",
      limit: "1"
    });
    if (!blueprints?.length) {
      return res.status(409).json({ error: "Approve an assessment blueprint before inviting candidates." });
    }

    const token = crypto.randomBytes(32).toString("base64url");
    const tokenHash = crypto.createHash("sha256").update(token).digest("hex");
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();
    const result = await client.rpc("cnc_create_candidate_invitation", {
      p_organization_id: req.params.organizationId,
      p_job_id: req.params.jobId,
      p_blueprint_id: blueprints[0].id,
      p_candidate_email: email,
      p_token_hash: tokenHash,
      p_expires_at: expiresAt
    });

    const frontendBase = (process.env.CANDIDATE_APP_URL || (process.env.FRONTEND_URL || "http://localhost:5173").split(",")[0])
      .trim().replace(/\/+$/, "");
    res.status(201).json({
      invitation: result,
      candidateEmail: email,
      jobTitle: jobs[0].title,
      inviteUrl: frontendBase + "/candidate/invite/" + token,
      expiresAt
    });
  } catch (error) { next(error); }
});

router.post("/invitations/accept", async (req, res, next) => {
  try {
    const token = String(req.body?.token || "").trim();
    const policyVersion = String(req.body?.policyVersion || "").trim();
    if (!/^[A-Za-z0-9_-]{40,60}$/.test(token)) {
      return res.status(400).json({ error: "Invitation link is invalid or incomplete." });
    }
    if (!policyVersion || policyVersion.length > 80) {
      return res.status(400).json({ error: "Assessment policy version is required." });
    }
    const tokenHash = crypto.createHash("sha256").update(token).digest("hex");
    const result = await clientFor(req).rpc("cnc_accept_candidate_invitation", {
      p_token_hash: tokenHash,
      p_policy_version: policyVersion
    });
    res.json({ invitation: result });
  } catch (error) { next(error); }
});

router.post("/invitations/:invitationId/start", async (req, res, next) => {
  try {
    const result = await clientFor(req).rpc("cnc_start_candidate_interview", {
      p_invitation_id: req.params.invitationId
    });
    res.status(201).json({ session: result });
  } catch (error) { next(error); }
});

async function loadCandidateInterview(client, sessionId) {
  const sessions = await client.select("cnc_interview_sessions", {
    select: "id,organization_id,job_id,blueprint_id,candidate_user_id,status,time_budget_seconds,started_at,completed_at",
    id: "eq." + sessionId,
    limit: "1"
  });
  if (!sessions?.length) {
    const error = new Error("Interview session not found or access denied.");
    error.status = 404;
    throw error;
  }

  const session = sessions[0];
  const jobRows = await client.select("cnc_job_requisitions", {
    select: "id,title,job_family,seniority",
    id: "eq." + session.job_id,
    limit: "1"
  });
  const blueprints = await client.select("cnc_job_blueprints", {
    select: "id,version,status,time_budget_seconds,max_turns,competencies:cnc_blueprint_competencies(id,competency_id,importance,minimum_level,weight,assessment_methods,evidence_criteria,question_seeds,sort_order,competency:cnc_competency_definitions(code,name))",
    id: "eq." + session.blueprint_id,
    limit: "1"
  });
  if (!blueprints?.length) {
    const error = new Error("The approved assessment blueprint is unavailable.");
    error.status = 409;
    throw error;
  }
  const blueprint = blueprints[0];
  const [turnRows, evidenceRows] = await Promise.all([
    client.select("cnc_interview_turns", {
      select: "id,turn_number,competency_code,question_type,prompt,response_text,transcript_confidence,difficulty_level,evaluation_status,evaluation,next_action,asked_at,answered_at",
      session_id: "eq." + sessionId,
      order: "turn_number.asc"
    }),
    client.select("cnc_evidence_records", {
      select: "id,turn_id,blueprint_competency_id,status,proficiency_level,confidence,summary,created_at",
      session_id: "eq." + sessionId,
      order: "created_at.asc"
    })
  ]);

  const competencies = (blueprint.competencies || []).map(item => ({
    id: item.id,
    code: item.competency?.code,
    name: item.competency?.name,
    importance: item.importance,
    minimumLevel: item.minimum_level,
    weight: Number(item.weight),
    assessmentMethods: item.assessment_methods || [],
    evidenceCriteria: item.evidence_criteria || [],
    questionSeeds: item.question_seeds || {},
    sortOrder: item.sort_order
  })).filter(item => item.code);

  const competencyCodeByBlueprintId = new Map(
    (blueprint.competencies || []).map(item => [item.id, item.competency?.code])
  );

  return {
    session,
    job: jobRows?.[0] || null,
    blueprint: {
      id: blueprint.id,
      version: blueprint.version,
      status: blueprint.status,
      timeBudgetSeconds: blueprint.time_budget_seconds,
      maxTurns: blueprint.max_turns,
      competencies
    },
    turns: (turnRows || []).map(turn => ({
      id: turn.id,
      turnNumber: turn.turn_number,
      competencyCode: turn.competency_code,
      questionType: turn.question_type,
      prompt: turn.prompt,
      responseText: turn.response_text,
      transcriptConfidence: turn.transcript_confidence,
      difficultyLevel: turn.difficulty_level,
      evaluationStatus: turn.evaluation_status,
      evaluation: turn.evaluation,
      nextAction: turn.next_action,
      askedAt: turn.asked_at,
      answeredAt: turn.answered_at
    })),
    evidence: (evidenceRows || []).map(item => ({
      id: item.id,
      turnId: item.turn_id,
      competencyCode: competencyCodeByBlueprintId.get(item.blueprint_competency_id),
      status: item.status,
      proficiencyLevel: item.proficiency_level,
      confidence: item.confidence,
      summary: item.summary,
      createdAt: item.created_at
    })).filter(item => item.competencyCode)
  };
}

router.get("/interviews/:sessionId", async (req, res, next) => {
  try {
    const data = await loadCandidateInterview(clientFor(req), req.params.sessionId);
    res.json(data);
  } catch (error) { next(error); }
});

router.post("/interviews/:sessionId/next", async (req, res, next) => {
  try {
    const client = clientFor(req);
    const data = await loadCandidateInterview(client, req.params.sessionId);
    const action = validateControllerAction(
      selectNextAction({
        blueprint: data.blueprint,
        turns: data.turns,
        evidence: data.evidence,
        session: {
          status: data.session.status,
          startedAt: data.session.started_at,
          timeBudgetSeconds: data.session.time_budget_seconds,
          maxTurns: data.blueprint.maxTurns
        }
      }),
      data.blueprint,
      { status: data.session.status }
    );

    if (action.type === "await_evaluation") {
      return res.status(202).json({
        waitingForReview: true,
        action,
        message: "Your response is saved. The assessment reviewer is validating the evidence before the next adaptive question."
      });
    }

    if (action.type === "complete") {
      const result = await client.rpc("cnc_complete_candidate_interview", {
        p_session_id: req.params.sessionId
      });
      return res.json({ completed: true, result, action });
    }

    const created = await client.rpc("cnc_create_interview_turn", {
      p_session_id: req.params.sessionId,
      p_competency_code: action.competencyCode,
      p_question_type: action.questionType,
      p_prompt: action.prompt,
      p_difficulty_level: action.difficultyLevel || 1,
      p_next_action: action
    });
    return res.status(201).json({
      turn: {
        id: created.turn_id,
        turnNumber: created.turn_number,
        competencyCode: action.competencyCode,
        questionType: action.questionType,
        prompt: action.prompt,
        difficultyLevel: action.difficultyLevel || 1
      },
      action
    });
  } catch (error) { next(error); }
});

router.post("/interviews/:sessionId/turns/:turnId/response", async (req, res, next) => {
  try {
    const responseText = String(req.body?.responseText || "").trim();
    const rawConfidence = req.body?.transcriptConfidence;
    const confidence = rawConfidence === null || rawConfidence === undefined || rawConfidence === ""
      ? null
      : Number(rawConfidence);
    if (confidence !== null && (!Number.isFinite(confidence) || confidence < 0 || confidence > 1)) {
      return res.status(400).json({ error: "Transcript confidence must be between 0 and 1." });
    }
    const result = await clientFor(req).rpc("cnc_submit_interview_response", {
      p_turn_id: req.params.turnId,
      p_response_text: responseText,
      p_transcript_confidence: confidence
    });
    res.json({ result });
  } catch (error) { next(error); }
});



router.get("/interviews/:sessionId/simulations", async (req, res, next) => {
  try {
    const client = clientFor(req);
    const interview = await loadCandidateInterview(client, req.params.sessionId);
    if (interview.session.status !== "in_progress" && interview.session.status !== "completed") {
      return res.status(409).json({ error: "This interview is not available for work simulations." });
    }
    const [simulations, submissions] = await Promise.all([
      client.select("cnc_work_simulations", {
        select: "id,task_key,title,work_type,instructions,scenario,expected_deliverables,ai_policy,duration_seconds,competency:cnc_competency_definitions(code,name)",
        blueprint_id: "eq." + interview.session.blueprint_id,
        active: "eq.true",
        order: "created_at.asc"
      }),
      client.select("cnc_work_submissions", {
        select: "id,simulation_id,response,status,submitted_at,reviewed_at",
        session_id: "eq." + req.params.sessionId,
        order: "submitted_at.desc"
      })
    ]);
    const bySimulation = new Map((submissions || []).map(item => [item.simulation_id,item]));
    res.json({
      simulations: (simulations || []).map(item => ({
        ...item,
        submission: bySimulation.get(item.id) || null
      }))
    });
  } catch (error) { next(error); }
});

router.post("/interviews/:sessionId/simulations/:simulationId/submission", async (req, res, next) => {
  try {
    const client = clientFor(req);
    await loadCandidateInterview(client, req.params.sessionId);
    const responseText = String(req.body?.response || "").trim();
    if (responseText.length < 1 || responseText.length > 20000) {
      return res.status(400).json({ error: "Work simulation response must be 1–20,000 characters." });
    }
    const result = await client.rpc("cnc_submit_work_simulation", {
      p_session_id: req.params.sessionId,
      p_simulation_id: req.params.simulationId,
      p_response: {
        response: responseText,
        submitted_from: "candidate_workspace"
      }
    });
    res.status(201).json({ submission: result });
  } catch (error) { next(error); }
});

router.get("/organizations/:organizationId/simulation-reviews", async (req, res, next) => {
  try {
    const client = await requireOrgRole(req, ["owner","admin","hiring_manager","reviewer"]);
    const submissions = await client.select("cnc_work_submissions", {
      select: "id,simulation_id,session_id,candidate_user_id,response,status,submitted_at",
      status: "eq.pending_review",
      order: "submitted_at.asc",
      limit: "100"
    });
    const reviews = [];
    for (const submission of submissions || []) {
      const [sessions, simulations] = await Promise.all([
        client.select("cnc_interview_sessions", {
          select: "id,organization_id,job_id,blueprint_id,candidate_user_id",
          id: "eq." + submission.session_id,
          organization_id: "eq." + req.params.organizationId,
          limit: "1"
        }),
        client.select("cnc_work_simulations", {
          select: "id,title,work_type,competency:cnc_competency_definitions(code,name)",
          id: "eq." + submission.simulation_id,
          limit: "1"
        })
      ]);
      if (!sessions?.length || !simulations?.length) continue;
      const [jobs, invitations] = await Promise.all([
        client.select("cnc_job_requisitions", {
          select: "title",
          id: "eq." + sessions[0].job_id,
          limit: "1"
        }),
        client.select("cnc_candidate_invitations", {
          select: "candidate_email",
          candidate_user_id: "eq." + submission.candidate_user_id,
          job_id: "eq." + sessions[0].job_id,
          limit: "1"
        })
      ]);
      reviews.push({
        ...submission,
        candidateEmail: invitations?.[0]?.candidate_email || null,
        jobTitle: jobs?.[0]?.title || "Job assessment",
        simulation: simulations[0]
      });
    }
    res.json({ reviews });
  } catch (error) { next(error); }
});

router.post("/organizations/:organizationId/simulation-reviews/:submissionId", async (req, res, next) => {
  try {
    const client = await requireOrgRole(req, ["owner","admin","hiring_manager","reviewer"]);
    const submissions = await client.select("cnc_work_submissions", {
      select: "id,session_id",
      id: "eq." + req.params.submissionId,
      limit: "1"
    });
    if (!submissions?.length) return res.status(404).json({ error: "Work submission not found." });
    const sessions = await client.select("cnc_interview_sessions", {
      select: "id,organization_id",
      id: "eq." + submissions[0].session_id,
      organization_id: "eq." + req.params.organizationId,
      limit: "1"
    });
    if (!sessions?.length) return res.status(404).json({ error: "Work submission not found in this organisation." });

    const status = req.body?.status;
    const proficiencyLevel = status === "insufficient" ? null : Number(req.body?.proficiencyLevel);
    const confidence = req.body?.confidence == null ? null : Number(req.body.confidence);
    const result = await client.rpc("cnc_record_work_submission_evidence", {
      p_submission_id: req.params.submissionId,
      p_status: status,
      p_proficiency_level: proficiencyLevel,
      p_confidence: confidence,
      p_summary: String(req.body?.summary || ""),
      p_supporting_excerpt: String(req.body?.supportingExcerpt || ""),
      p_evaluator_version: "human-review-v1"
    });
    res.json({ evidence: result });
  } catch (error) { next(error); }
});

router.get("/organizations/:organizationId/review-queue", async (req, res, next) => {
  try {
    const client = await requireOrgRole(req, ["owner","admin","hiring_manager","reviewer"]);
    const sessions = await client.select("cnc_interview_sessions", {
      select: "id,job_id,candidate_user_id,invitation_id,status,started_at",
      organization_id: "eq." + req.params.organizationId,
      status: "eq.in_progress",
      order: "started_at.desc",
      limit: "100"
    });
    const queue = [];
    for (const session of sessions || []) {
      const turns = await client.select("cnc_interview_turns", {
        select: "id,turn_number,competency_code,question_type,prompt,response_text,transcript_confidence,answered_at",
        session_id: "eq." + session.id,
        evaluation_status: "eq.pending_review",
        response_text: "not.is.null",
        order: "turn_number.asc"
      });
      if (!turns?.length) continue;
      const [jobs, invitations] = await Promise.all([
        client.select("cnc_job_requisitions", {
          select: "title,job_family",
          id: "eq." + session.job_id,
          limit: "1"
        }),
        session.invitation_id ? client.select("cnc_candidate_invitations", {
          select: "candidate_email",
          id: "eq." + session.invitation_id,
          limit: "1"
        }) : Promise.resolve([])
      ]);
      for (const turn of turns) {
        queue.push({
          sessionId: session.id,
          candidateUserId: session.candidate_user_id,
          candidateEmail: invitations?.[0]?.candidate_email || null,
          jobTitle: jobs?.[0]?.title || "Job assessment",
          jobFamily: jobs?.[0]?.job_family || null,
          sessionStartedAt: session.started_at,
          turn
        });
      }
    }
    res.json({ reviews: queue });
  } catch (error) { next(error); }
});

router.post("/organizations/:organizationId/interviews/:sessionId/turns/:turnId/review", async (req, res, next) => {
  try {
    const client = await requireOrgRole(req, ["owner","admin","hiring_manager","reviewer"]);
    const sessions = await client.select("cnc_interview_sessions", {
      select: "id,organization_id",
      id: "eq." + req.params.sessionId,
      organization_id: "eq." + req.params.organizationId,
      limit: "1"
    });
    if (!sessions?.length) return res.status(404).json({ error: "Interview session not found in this organisation." });
    const turns = await client.select("cnc_interview_turns", {
      select: "id,session_id",
      id: "eq." + req.params.turnId,
      session_id: "eq." + req.params.sessionId,
      limit: "1"
    });
    if (!turns?.length) return res.status(404).json({ error: "Answered interview turn not found." });

    const status = req.body?.status;
    const proficiencyLevel = Number(req.body?.proficiencyLevel);
    const confidence = req.body?.confidence === null || req.body?.confidence === undefined
      ? null : Number(req.body.confidence);
    const result = await client.rpc("cnc_record_reviewer_evidence", {
      p_turn_id: req.params.turnId,
      p_status: status,
      p_proficiency_level: proficiencyLevel,
      p_confidence: confidence,
      p_summary: String(req.body?.summary || ""),
      p_supporting_excerpt: String(req.body?.supportingExcerpt || ""),
      p_evaluator_version: "human-review-v1"
    });
    res.json({ evidence: result });
  } catch (error) { next(error); }
});

router.post("/interviews/:sessionId/complete", async (req, res, next) => {
  try {
    const result = await clientFor(req).rpc("cnc_complete_candidate_interview", {
      p_session_id: req.params.sessionId
    });
    res.json({ result });
  } catch (error) { next(error); }
});


router.get("/organizations/:organizationId/invitations", async (req, res, next) => {
  try {
    await requireOrgRole(req, ["owner","admin","recruiter","hiring_manager","reviewer","auditor"]);
    const invitations = await clientFor(req).select("cnc_candidate_invitations", {
      select: "id,job_id,blueprint_id,candidate_email,status,expires_at,accepted_at,created_at",
      organization_id: "eq." + req.params.organizationId,
      order: "created_at.desc",
      limit: "200"
    });
    res.json({ invitations: invitations || [] });
  } catch (error) { next(error); }
});

router.get("/organizations/:organizationId/interviews", async (req, res, next) => {
  try {
    const client = await requireOrgRole(req, ["owner","admin","recruiter","hiring_manager","reviewer","auditor"]);
    const status = req.query.status;
    const query = {
      select: "id,job_id,blueprint_id,candidate_user_id,invitation_id,status,started_at,completed_at",
      organization_id: "eq." + req.params.organizationId,
      order: "created_at.desc",
      limit: "200"
    };
    if (status && ["scheduled","in_progress","paused","completed","cancelled","expired"].includes(status)) {
      query.status = "eq." + status;
    }
    const sessions = await client.select("cnc_interview_sessions", query);
    const interviews = [];
    for (const session of sessions || []) {
      const [jobs, invitations, reports] = await Promise.all([
        client.select("cnc_job_requisitions", {
          select: "title,job_family",
          id: "eq." + session.job_id,
          limit: "1"
        }),
        session.invitation_id ? client.select("cnc_candidate_invitations", {
          select: "candidate_email,status",
          id: "eq." + session.invitation_id,
          limit: "1"
        }) : Promise.resolve([]),
        client.select("cnc_assessment_reports", {
          select: "id,status,generated_at,released_at",
          session_id: "eq." + session.id,
          limit: "1"
        })
      ]);
      interviews.push({
        ...session,
        job: jobs?.[0] || null,
        candidateEmail: invitations?.[0]?.candidate_email || null,
        invitationStatus: invitations?.[0]?.status || null,
        report: reports?.[0] || null
      });
    }
    res.json({ interviews });
  } catch (error) { next(error); }
});

router.post("/organizations/:organizationId/interviews/:sessionId/report/generate", async (req, res, next) => {
  try {
    const client = await requireOrgRole(req, ["owner","admin","hiring_manager","reviewer"]);
    const sessions = await client.select("cnc_interview_sessions", {
      select: "id,organization_id",
      id: "eq." + req.params.sessionId,
      organization_id: "eq." + req.params.organizationId,
      status: "eq.completed",
      limit: "1"
    });
    if (!sessions?.length) return res.status(404).json({ error: "Completed interview not found in this organisation." });
    const result = await client.rpc("cnc_generate_assessment_report", {
      p_session_id: req.params.sessionId
    });
    res.status(201).json({ report: result });
  } catch (error) { next(error); }
});

router.post("/organizations/:organizationId/reports/:reportId/review", async (req, res, next) => {
  try {
    const client = await requireOrgRole(req, ["owner","admin","hiring_manager","reviewer"]);
    const reports = await client.select("cnc_assessment_reports", {
      select: "id,session_id",
      id: "eq." + req.params.reportId,
      limit: "1"
    });
    if (!reports?.length) return res.status(404).json({ error: "Assessment report not found." });
    const sessions = await client.select("cnc_interview_sessions", {
      select: "id,organization_id",
      id: "eq." + reports[0].session_id,
      organization_id: "eq." + req.params.organizationId,
      limit: "1"
    });
    if (!sessions?.length) return res.status(404).json({ error: "Report not found in this organisation." });
    const result = await client.rpc("cnc_review_assessment_report", {
      p_report_id: req.params.reportId
    });
    res.json({ result });
  } catch (error) { next(error); }
});

router.post("/organizations/:organizationId/reports/:reportId/release", async (req, res, next) => {
  try {
    const client = await requireOrgRole(req, ["owner","admin","hiring_manager"]);
    const reports = await client.select("cnc_assessment_reports", {
      select: "id,session_id",
      id: "eq." + req.params.reportId,
      limit: "1"
    });
    if (!reports?.length) return res.status(404).json({ error: "Assessment report not found." });
    const sessions = await client.select("cnc_interview_sessions", {
      select: "id,organization_id",
      id: "eq." + reports[0].session_id,
      organization_id: "eq." + req.params.organizationId,
      limit: "1"
    });
    if (!sessions?.length) return res.status(404).json({ error: "Report not found in this organisation." });
    const result = await client.rpc("cnc_release_assessment_report", {
      p_report_id: req.params.reportId
    });
    res.json({ result });
  } catch (error) { next(error); }
});

router.get("/interviews/:sessionId/report", async (req, res, next) => {
  try {
    const reports = await clientFor(req).select("cnc_assessment_reports", {
      select: "id,session_id,report,status,generated_at,reviewed_at,released_at",
      session_id: "eq." + req.params.sessionId,
      limit: "1"
    });
    if (!reports?.length) return res.status(404).json({ error: "No released assessment report is available yet." });
    res.json({ report: reports[0] });
  } catch (error) { next(error); }
});


/* -------------------------------------------------------------------------- */
/* Company portal: job description ownership, publishing and applicant review */
/* -------------------------------------------------------------------------- */

router.get("/organizations/:organizationId/jobs/:jobId", async (req, res, next) => {
  try {
    const client = await requireOrgRole(req, ["owner","admin","recruiter","hiring_manager","reviewer","auditor"]);
    const jobs = await client.select("cnc_job_requisitions", {
      select: "id,organization_id,title,job_family,description,seniority,employment_type,location,status,created_at,updated_at",
      id: "eq." + req.params.jobId,
      organization_id: "eq." + req.params.organizationId,
      limit: "1"
    });
    if (!jobs?.length) return res.status(404).json({ error: "Job requisition not found." });

    const blueprints = await client.select("cnc_job_blueprints", {
      select: "id,version,status,time_budget_seconds,max_turns,created_at,approved_at",
      job_id: "eq." + req.params.jobId,
      order: "version.desc",
      limit: "1"
    });
    let competencies = [];
    if (blueprints?.length) {
      const rows = await client.select("cnc_blueprint_competencies", {
        select: "id,importance,minimum_level,weight,assessment_methods,evidence_criteria,question_seeds,sort_order,competency:cnc_competency_definitions(code,name,job_family,description)",
        blueprint_id: "eq." + blueprints[0].id,
        order: "sort_order.asc"
      });
      competencies = (rows || []).map(item => ({
        code: item.competency?.code,
        name: item.competency?.name,
        importance: item.importance,
        minimumLevel: item.minimum_level,
        weight: Number(item.weight),
        assessmentMethods: item.assessment_methods || [],
        evidenceCriteria: item.evidence_criteria || [],
        questionSeeds: item.question_seeds || {},
        sortOrder: item.sort_order
      })).filter(item => item.code);
    }

    const applications = await client.select("cnc_job_applications", {
      select: "id",
      job_id: "eq." + req.params.jobId,
      status: "not.eq.withdrawn"
    });

    res.json({
      job: jobs[0],
      blueprint: blueprints?.[0] || null,
      competencies,
      applicationCount: applications?.length || 0
    });
  } catch (error) { next(error); }
});

router.put("/organizations/:organizationId/jobs/:jobId", async (req, res, next) => {
  try {
    const client = await requireOrgRole(req, ["owner","admin","recruiter","hiring_manager"]);
    const title = String(req.body?.title || "").trim();
    const description = String(req.body?.description || "").trim();
    const jobFamily = req.body?.jobFamily;
    const seniority = req.body?.seniority || "entry";
    const employmentType = req.body?.employmentType || "full_time";
    const location = String(req.body?.location || "").trim();
    const timeBudgetSeconds = Number(req.body?.timeBudgetSeconds || 2700);

    if (title.length < 2 || title.length > 160) return res.status(400).json({ error: "Job title must be 2–160 characters." });
    if (description.length < 40 || description.length > 30000) return res.status(400).json({ error: "Job description must be 40–30,000 characters." });
    if (!["technology","business"].includes(jobFamily)) return res.status(400).json({ error: "Job family must be technology or business." });
    if (!["full_time","part_time","contract","internship","temporary"].includes(employmentType)) return res.status(400).json({ error: "Unsupported employment type." });
    if (!Number.isInteger(timeBudgetSeconds) || timeBudgetSeconds < 300 || timeBudgetSeconds > 10800) return res.status(400).json({ error: "Interview time budget must be 5–180 minutes." });

    const competencies = validateBlueprint({ competencies: req.body?.competencies });
    const result = await client.rpc("cnc_update_job_with_blueprint", {
      p_organization_id: req.params.organizationId,
      p_job_id: req.params.jobId,
      p_title: title,
      p_job_family: jobFamily,
      p_description: description,
      p_seniority: seniority,
      p_employment_type: employmentType,
      p_location: location,
      p_time_budget_seconds: timeBudgetSeconds,
      p_competencies: competencies
    });
    res.json({ result, message: "Job updated. The new assessment blueprint must be approved before republishing." });
  } catch (error) { next(error); }
});

router.post("/organizations/:organizationId/jobs/:jobId/publish", async (req, res, next) => {
  try {
    const result = await clientFor(req).rpc("cnc_publish_job", {
      p_organization_id: req.params.organizationId,
      p_job_id: req.params.jobId
    });
    res.json({ result });
  } catch (error) { next(error); }
});

router.post("/organizations/:organizationId/jobs/:jobId/status", async (req, res, next) => {
  try {
    const result = await clientFor(req).rpc("cnc_set_job_status", {
      p_organization_id: req.params.organizationId,
      p_job_id: req.params.jobId,
      p_status: req.body?.status
    });
    res.json({ result });
  } catch (error) { next(error); }
});

router.get("/organizations/:organizationId/applications", async (req, res, next) => {
  try {
    const client = await requireOrgRole(req, ["owner","admin","recruiter","hiring_manager","reviewer"]);
    const query = {
      select: "id,job_id,candidate_user_id,candidate_email,cover_note,status,company_note,reviewed_at,created_at,job:cnc_job_requisitions(id,title,job_family,status)",
      organization_id: "eq." + req.params.organizationId,
      order: "created_at.desc",
      limit: "300"
    };
    if (req.query.jobId) query.job_id = "eq." + req.query.jobId;
    res.json({ applications: await client.select("cnc_job_applications", query) || [] });
  } catch (error) { next(error); }
});

router.post("/organizations/:organizationId/applications/:applicationId/status", async (req, res, next) => {
  try {
    const client = await requireOrgRole(req, ["owner","admin","recruiter","hiring_manager"]);
    const found = await client.select("cnc_job_applications", {
      select: "id,organization_id",
      id: "eq." + req.params.applicationId,
      organization_id: "eq." + req.params.organizationId,
      limit: "1"
    });
    if (!found?.length) return res.status(404).json({ error: "Application not found in this organisation." });
    const status = req.body?.status;
    const result = await client.rpc("cnc_update_application_status", {
      p_application_id: req.params.applicationId,
      p_status: status,
      p_company_note: String(req.body?.companyNote || "")
    });
    res.json({ result });
  } catch (error) { next(error); }
});

/* -------------------------------------------------------------------------- */
/* Employee portal: published job descriptions and personal applications      */
/* -------------------------------------------------------------------------- */

router.get("/employee/jobs", async (req, res, next) => {
  try {
    const client = clientFor(req);
    const rows = await client.select("cnc_job_requisitions", {
      select: "id,title,job_family,description,seniority,employment_type,location,created_at,organization_id",
      status: "eq.open",
      order: "created_at.desc",
      limit: "200"
    });
    const needle = String(req.query.q || "").trim().toLowerCase();
    const family = String(req.query.family || "").trim();
    const jobs = (rows || []).filter(job => {
      const searchable = [job.title,job.job_family,job.seniority,job.location,job.description].join(" ").toLowerCase();
      return (!needle || searchable.includes(needle)) && (!family || family === "all" || job.job_family === family);
    });
    res.json({ jobs });
  } catch (error) { next(error); }
});

router.get("/employee/jobs/:jobId", async (req, res, next) => {
  try {
    const client = clientFor(req);
    const rows = await client.select("cnc_job_requisitions", {
      select: "id,title,job_family,description,seniority,employment_type,location,status,created_at,organization_id",
      id: "eq." + req.params.jobId,
      status: "eq.open",
      limit: "1"
    });
    if (!rows?.length) return res.status(404).json({ error: "This job is not currently available." });
    const [applications, currentBlueprints] = await Promise.all([
      client.select("cnc_job_applications", {
        select: "id,status,created_at",
        job_id: "eq." + req.params.jobId,
        candidate_user_id: "eq." + req.supabaseUser.id,
        limit: "1"
      }),
      client.select("cnc_job_blueprints", {
        select: "version,status",
        job_id: "eq." + req.params.jobId,
        order: "version.desc",
        limit: "1"
      })
    ]);
    res.json({
      job: rows[0],
      assessmentVersion: currentBlueprints?.[0]?.version || null,
      application: applications?.[0] || null
    });
  } catch (error) { next(error); }
});

router.post("/employee/jobs/:jobId/apply", async (req, res, next) => {
  try {
    const result = await clientFor(req).rpc("cnc_apply_to_job", {
      p_job_id: req.params.jobId,
      p_cover_note: String(req.body?.coverNote || "")
    });
    res.status(201).json({ result });
  } catch (error) { next(error); }
});

router.get("/employee/applications", async (req, res, next) => {
  try {
    const applications = await clientFor(req).select("cnc_job_applications", {
      select: "id,job_id,candidate_email,cover_note,status,company_note,created_at,updated_at,job:cnc_job_requisitions(id,title,job_family,location,employment_type,status)",
      candidate_user_id: "eq." + req.supabaseUser.id,
      order: "created_at.desc",
      limit: "200"
    });
    res.json({ applications: applications || [] });
  } catch (error) { next(error); }
});

router.post("/employee/applications/:applicationId/withdraw", async (req, res, next) => {
  try {
    const result = await clientFor(req).rpc("cnc_withdraw_job_application", {
      p_application_id: req.params.applicationId
    });
    res.json({ result });
  } catch (error) { next(error); }
});


router.use((error, req, res, next) => {
  const status = Number(error.status) || 500;
  if (status >= 500) console.error("[api/v2]", error.message);
  res.status(status).json({
    error: status >= 500 && status === 500 ? "The enterprise service could not complete this request." : error.message,
    code: error.code || null
  });
});

module.exports = router;
