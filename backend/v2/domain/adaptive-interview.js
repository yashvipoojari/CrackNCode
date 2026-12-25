const IMPORTANCE_ORDER = { critical: 0, high: 1, medium: 2, low: 3 };
const MAX_PROBES_PER_COMPETENCY = 3;
const LOW_TRANSCRIPT_CONFIDENCE = 0.72;

function elapsedSeconds(startedAt, now = Date.now()) {
  const start = typeof startedAt === "number" ? startedAt : new Date(startedAt).getTime();
  return Math.max(0, Math.floor((now - start) / 1000));
}

function evidenceFor(evidence = [], competencyCode) {
  return evidence.filter(item => item.competencyCode === competencyCode);
}

function latestTurnFor(turns = [], competencyCode) {
  return turns.filter(turn => turn.competencyCode === competencyCode)
    .sort((a, b) => (b.turnNumber || 0) - (a.turnNumber || 0))[0] || null;
}

function selectNextAction({
  blueprint,
  turns = [],
  evidence = [],
  session = {},
  now = Date.now()
}) {
  if (!blueprint || !Array.isArray(blueprint.competencies) || !blueprint.competencies.length) {
    throw new Error("An approved blueprint with competencies is required.");
  }
  if (session.status !== "in_progress") {
    return { type: "complete", reason: "session_not_in_progress" };
  }
  if (turns.length >= (session.maxTurns || blueprint.maxTurns || 24)) {
    return { type: "complete", reason: "max_turns_reached" };
  }
  const budget = Number(session.timeBudgetSeconds || blueprint.timeBudgetSeconds || 2700);
  const elapsed = elapsedSeconds(session.startedAt, now);
  if (elapsed >= budget) return { type: "complete", reason: "time_budget_exhausted" };

  const lastTurn = turns.slice().sort((a,b)=>(b.turnNumber||0)-(a.turnNumber||0))[0];
  if (lastTurn && lastTurn.responseText && lastTurn.transcriptConfidence != null &&
      Number(lastTurn.transcriptConfidence) < LOW_TRANSCRIPT_CONFIDENCE) {
    return {
      type: "clarify_transcript",
      competencyCode: lastTurn.competencyCode,
      questionType: "clarification",
      prompt: "I may not have captured that accurately. Could you repeat or clarify your last answer?",
      reason: "low_transcript_confidence",
      difficultyLevel: lastTurn.difficultyLevel || 1
    };
  }
  if (lastTurn && lastTurn.responseText && lastTurn.evaluationStatus === "pending_review") {
    return {
      type: "await_evaluation",
      competencyCode: lastTurn.competencyCode,
      reason: "response_waiting_for_evidence_review"
    };
  }

  const ranked = blueprint.competencies.slice().sort((a,b) => {
    const priority = IMPORTANCE_ORDER[a.importance] - IMPORTANCE_ORDER[b.importance];
    return priority || (a.sortOrder || 0) - (b.sortOrder || 0);
  });

  for (const competency of ranked) {
    const code = competency.code;
    const records = evidenceFor(evidence, code);
    const turnsForCompetency = turns.filter(t => t.competencyCode === code);
    const latestEvidence = records.slice().sort((a,b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))[0];
    const validCount = records.filter(e => ["partial","demonstrated","not_demonstrated"].includes(e.status)).length;
    if (turnsForCompetency.length >= MAX_PROBES_PER_COMPETENCY + 1) continue;

    const seeds = competency.questionSeeds || {};
    const choose = (key, fallback) => {
      const list = Array.isArray(seeds[key]) ? seeds[key] : [];
      const used = new Set(turnsForCompetency.map(t => t.prompt));
      return list.find(prompt => !used.has(prompt)) || fallback;
    };

    if (!latestEvidence) {
      return {
        type: "ask_anchor",
        competencyCode: code,
        questionType: "anchor",
        prompt: choose("anchor", "Please describe your experience with " + competency.name + "."),
        reason: "competency_not_assessed",
        difficultyLevel: 1
      };
    }

    if (latestEvidence.status === "insufficient" || latestEvidence.status === "partial") {
      const useApplication = latestEvidence.status === "partial" && competency.assessmentMethods?.some(m => m === "simulation" || m === "case_study" || m === "code");
      return {
        type: useApplication ? "ask_application" : "ask_probe",
        competencyCode: code,
        questionType: useApplication ? "application" : "probe",
        prompt: choose(useApplication ? "application" : "probes", "Could you give a more specific example and explain the steps you took?"),
        reason: latestEvidence.status === "partial" ? "evidence_has_gaps" : "evidence_insufficient",
        difficultyLevel: Math.min(4, Math.max(1, latestEvidence.proficiencyLevel || 2))
      };
    }

    if (latestEvidence.status === "demonstrated" && validCount < 2 &&
        competency.assessmentMethods?.some(m => m === "simulation" || m === "case_study" || m === "code")) {
      return {
        type: "ask_application",
        competencyCode: code,
        questionType: "application",
        prompt: choose("application", "Apply that approach to a realistic task and explain your decisions."),
        reason: "validate_knowledge_in_application",
        difficultyLevel: Math.min(4, Math.max(2, latestEvidence.proficiencyLevel || 2))
      };
    }

    if (latestEvidence.status === "not_demonstrated" && validCount < 2) {
      return {
        type: "ask_probe",
        competencyCode: code,
        questionType: "probe",
        prompt: choose("probes", "Could you walk me through how you would approach this step by step?"),
        reason: "confirm_evidence_before_closing",
        difficultyLevel: 1
      };
    }
  }

  return { type: "complete", reason: "blueprint_evidence_coverage_reached" };
}

function validateControllerAction(action, blueprint, session) {
  const allowed = new Set([
    "ask_anchor","ask_probe","ask_application","ask_challenge","clarify_transcript","await_evaluation","complete"
  ]);
  if (!action || !allowed.has(action.type)) throw new Error("Controller returned an unsupported action.");
  if (action.type === "complete" || action.type === "await_evaluation") return action;
  const competency = blueprint.competencies.find(c => c.code === action.competencyCode);
  if (!competency) throw new Error("Controller selected a competency outside the approved blueprint.");
  if (action.prompt && action.prompt.length > 1200) throw new Error("Prompt exceeds the allowed length.");
  if (session.status !== "in_progress") throw new Error("Cannot ask a question when the session is not active.");
  return action;
}

module.exports = {
  selectNextAction,
  validateControllerAction,
  LOW_TRANSCRIPT_CONFIDENCE,
  MAX_PROBES_PER_COMPETENCY
};
