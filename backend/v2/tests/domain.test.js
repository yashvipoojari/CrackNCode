const test = require("node:test");
const assert = require("node:assert/strict");

const {
  analyseJobDescription,
  validateBlueprint
} = require("../domain/job-blueprint");
const {
  selectNextAction,
  validateControllerAction
} = require("../domain/adaptive-interview");

test("technology job description produces an editable technology blueprint", () => {
  const result = analyseJobDescription({
    title: "Junior Java Software Engineer",
    jobFamily: "technology",
    seniority: "entry",
    description: "Build Java REST APIs, write SQL queries, debug services, create unit tests and collaborate with developers."
  });

  assert.equal(result.jobFamily, "technology");
  assert.equal(result.requiresHumanApproval, true);
  assert.equal(result.source, "rule_based");
  assert.ok(result.competencies.some(item => item.code === "java_programming"));
  assert.ok(result.competencies.some(item => item.code === "data_structures_algorithms"));
  assert.ok(result.competencies.every(item => item.questionSeeds.anchor.length > 0));
});

test("business job description produces business competencies", () => {
  const result = analyseJobDescription({
    title: "SAP FICO Consultant",
    jobFamily: "business",
    seniority: "junior",
    description: "Work with finance stakeholders, analyse SAP FICO configuration, investigate reconciliations, document requirements and improve financial processes."
  });

  assert.equal(result.jobFamily, "business");
  assert.ok(result.competencies.some(item => item.code === "financial_acumen"));
  assert.ok(result.competencies.some(item => item.code === "requirements_analysis"));
});

test("job analyser rejects insufficient or unsupported input", () => {
  assert.throws(() => analyseJobDescription({title:"A",description:"Too short"}), /at least 2 characters|at least 40 characters/);
  assert.throws(() => analyseJobDescription({title:"Engineer",description:"A".repeat(30001)}), /30,000 character limit/);
  assert.throws(() => analyseJobDescription({title:"Engineer",description:"A".repeat(50),seniority:"wizard"}), /Unsupported seniority/);
});

test("blueprint validation rejects duplicates and unknown competency codes", () => {
  assert.throws(() => validateBlueprint({competencies:[
    {code:"java_programming"},
    {code:"java_programming"}
  ]}), /Duplicate competency/);
  assert.throws(() => validateBlueprint({competencies:[{code:"made_up_skill"}]}), /Unknown competency/);
  assert.throws(() => validateBlueprint({competencies:[{code:"java_programming",minimumLevel:5}]}), /Minimum level/);
});

const makeBlueprint = () => ({
  maxTurns: 12,
  timeBudgetSeconds: 2400,
  competencies: [
    {
      code: "java_programming", importance: "critical", sortOrder: 0,
      assessmentMethods: ["voice","code"],
      questionSeeds: {
        anchor: ["Explain a Java class design."],
        probes: ["Why did you choose that design?"],
        application: ["Refactor this class to improve testability."]
      }
    },
    {
      code: "communication", importance: "medium", sortOrder: 1,
      assessmentMethods: ["voice"],
      questionSeeds: {anchor:["Explain a complex idea to a non-specialist."]}
    }
  ]
});

test("adaptive controller starts with the highest-priority unassessed competency", () => {
  const action = selectNextAction({
    blueprint: makeBlueprint(),
    turns: [],
    evidence: [],
    session: {status:"in_progress",startedAt:Date.now(),timeBudgetSeconds:2400,maxTurns:12}
  });
  assert.equal(action.type, "ask_anchor");
  assert.equal(action.competencyCode, "java_programming");
  assert.equal(action.prompt, "Explain a Java class design.");
});

test("adaptive controller probes incomplete evidence instead of moving on", () => {
  const action = selectNextAction({
    blueprint: makeBlueprint(),
    turns: [{turnNumber:1,competencyCode:"java_programming",prompt:"Explain a Java class design.",responseText:"Classes group state and behavior."}],
    evidence: [{competencyCode:"java_programming",status:"partial",proficiencyLevel:2}],
    session: {status:"in_progress",startedAt:Date.now(),timeBudgetSeconds:2400,maxTurns:12}
  });
  assert.equal(action.type, "ask_application");
  assert.equal(action.reason, "evidence_has_gaps");
});

test("adaptive controller asks for transcript clarification before evaluation", () => {
  const action = selectNextAction({
    blueprint: makeBlueprint(),
    turns: [{turnNumber:1,competencyCode:"java_programming",responseText:"uncertain transcript",transcriptConfidence:0.42}],
    evidence: [],
    session: {status:"in_progress",startedAt:Date.now(),timeBudgetSeconds:2400,maxTurns:12}
  });
  assert.equal(action.type, "clarify_transcript");
  assert.equal(action.reason, "low_transcript_confidence");
});

test("adaptive controller waits for reviewer evidence instead of repeating a question", () => {
  const action = selectNextAction({
    blueprint: makeBlueprint(),
    turns: [{
      turnNumber: 1,
      competencyCode: "java_programming",
      prompt: "Explain a Java class design.",
      responseText: "A Java class groups state and behaviour.",
      transcriptConfidence: 0.96,
      evaluationStatus: "pending_review"
    }],
    evidence: [],
    session: {status:"in_progress",startedAt:Date.now(),timeBudgetSeconds:2400,maxTurns:12}
  });
  assert.equal(action.type, "await_evaluation");
  assert.equal(action.reason, "response_waiting_for_evidence_review");
});

test("adaptive controller completes when time or turn budget is exhausted", () => {
  const blueprint = makeBlueprint();
  const byTime = selectNextAction({
    blueprint, session:{status:"in_progress",startedAt:Date.now()-(2500*1000),timeBudgetSeconds:2400}
  });
  const byTurns = selectNextAction({
    blueprint, turns:Array.from({length:12},(_,i)=>({turnNumber:i+1})),
    session:{status:"in_progress",startedAt:Date.now(),timeBudgetSeconds:2400,maxTurns:12}
  });
  assert.equal(byTime.reason,"time_budget_exhausted");
  assert.equal(byTurns.reason,"max_turns_reached");
});

test("controller rejects action outside approved blueprint", () => {
  assert.throws(() => validateControllerAction({
    type:"ask_anchor",competencyCode:"unapproved_skill",prompt:"Arbitrary question"
  },makeBlueprint(),{status:"in_progress"}),/outside the approved blueprint/);
});
