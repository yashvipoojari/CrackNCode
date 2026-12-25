const CATALOG = {
  problem_solving: {
    name: "Problem Solving",
    family: "cross_functional",
    keywords: ["problem solving", "root cause", "troubleshoot", "debug", "solve", "investigate"],
    importance: "critical",
    methods: ["voice", "simulation"],
    evidence: ["Frames the problem", "Explains assumptions", "Compares viable approaches", "Justifies a decision"],
    seeds: {
      anchor: ["Walk me through a difficult problem you had to solve. How did you approach it?"],
      probes: ["What assumptions did you make, and how did you test them?"],
      application: ["Here is a new constraint. How would it change your approach?"],
      challenge: ["What alternative would you choose if the original approach became too costly?"]
    }
  },
  analytical_thinking: {
    name: "Analytical Thinking", family: "cross_functional",
    keywords: ["analytical", "analysis", "metrics", "insights", "evidence", "data-driven"],
    importance: "high", methods: ["voice", "simulation"],
    evidence: ["Identifies relevant evidence", "Separates facts from assumptions", "Explains reasoning", "Validates conclusions"],
    seeds: {
      anchor: ["Describe how you would investigate a result that differs significantly from expectations."],
      probes: ["Which evidence would change your conclusion?"],
      application: ["A new data point conflicts with your original conclusion. How do you proceed?"],
      challenge: ["How would you communicate uncertainty to a decision-maker?"]
    }
  },
  communication: {
    name: "Job-relevant Communication", family: "cross_functional",
    keywords: ["communication", "presentation", "written", "stakeholder", "client", "explain"],
    importance: "medium", methods: ["voice"],
    evidence: ["Provides a relevant explanation", "Structures key points", "Adapts detail to audience", "Checks understanding"],
    seeds: {
      anchor: ["Explain a complex topic from your work or studies to a non-specialist."],
      probes: ["How would you change that explanation for a senior stakeholder?"],
      application: ["A stakeholder disagrees with your recommendation. How would you explain your reasoning?"],
      challenge: ["Summarise the decision and its trade-offs in under one minute."]
    }
  },
  collaboration: {
    name: "Collaboration", family: "cross_functional",
    keywords: ["collaboration", "team", "cross-functional", "coordinate", "conflict", "feedback"],
    importance: "medium", methods: ["voice", "simulation"],
    evidence: ["Describes own contribution", "Incorporates relevant feedback", "Handles disagreement constructively", "Shares context"],
    seeds: {
      anchor: ["Tell me about a time you worked with others to complete a difficult task."],
      probes: ["What did you do when the team disagreed?"],
      application: ["A teammate raises a concern about your approach. How do you respond?"],
      challenge: ["How would you help a team move forward when there is no consensus?"]
    }
  },
  learning_agility: {
    name: "Learning Agility", family: "cross_functional",
    keywords: ["learn", "learning", "adapt", "new technology", "unfamiliar", "upskill"],
    importance: "high", methods: ["voice", "simulation"],
    evidence: ["Identifies learning need", "Uses a structured learning approach", "Applies feedback", "Adapts when new information appears"],
    seeds: {
      anchor: ["Describe a time you had to learn something unfamiliar to complete a task."],
      probes: ["How did you check that you had understood it correctly?"],
      application: ["You are assigned a task using a tool you have never used. What are your first steps?"],
      challenge: ["The first approach you learned does not work. How do you adapt?"]
    }
  },
  java_programming: {
    name: "Java Programming", family: "technology",
    keywords: ["java", "spring", "spring boot", "jvm", "object-oriented", "oop"],
    importance: "critical", methods: ["voice", "code"],
    evidence: ["Uses Java language constructs correctly", "Explains object-oriented design", "Handles errors and edge cases", "Produces maintainable code"],
    seeds: {
      anchor: ["Explain how you would model a real-world entity using classes and interfaces in Java."],
      probes: ["When would you prefer composition over inheritance?"],
      application: ["A class has too many responsibilities. How would you refactor it?"],
      challenge: ["How would you make this design easier to test and extend?"]
    }
  },
  python_programming: {
    name: "Python Programming", family: "technology",
    keywords: ["python", "django", "flask", "fastapi", "pandas", "numpy"],
    importance: "critical", methods: ["voice", "code"],
    evidence: ["Uses core language constructs", "Chooses suitable data structures", "Handles exceptions", "Writes readable and testable code"],
    seeds: {
      anchor: ["Describe how you would process a large collection of records in Python."],
      probes: ["How would you handle missing or malformed records?"],
      application: ["The data volume grows tenfold. What would you change?"],
      challenge: ["How would you test this code and measure its performance?"]
    }
  },
  data_structures_algorithms: {
    name: "Data Structures and Algorithms", family: "technology",
    keywords: ["algorithm", "data structure", "complexity", "array", "tree", "graph", "hash map", "leetcode"],
    importance: "critical", methods: ["voice", "code"],
    evidence: ["Selects an appropriate data structure", "Reasons about time complexity", "Reasons about space complexity", "Tests edge cases"],
    seeds: {
      anchor: ["Given a list of values and a target, explain an approach to find a matching pair."],
      probes: ["What are the time and space complexities of your approach?"],
      application: ["How would your solution change if the input arrived as a stream?"],
      challenge: ["What trade-offs would you make if memory were severely constrained?"]
    }
  },
  sql_databases: {
    name: "SQL and Database Design", family: "technology",
    keywords: ["sql", "database", "postgres", "mysql", "mongodb", "query", "schema", "normalization"],
    importance: "high", methods: ["voice", "simulation"],
    evidence: ["Writes correct queries", "Understands relationships and constraints", "Reasons about indexes", "Recognises transaction and consistency concerns"],
    seeds: {
      anchor: ["How would you investigate a SQL query that has become slow?"],
      probes: ["What would you look for in an execution plan?"],
      application: ["A report query scans millions of rows. What would you investigate first?"],
      challenge: ["What consistency or locking trade-offs arise if this report runs during heavy writes?"]
    }
  },
  api_engineering: {
    name: "API Engineering", family: "technology",
    keywords: ["api", "rest", "graphql", "endpoint", "microservice", "http", "integration"],
    importance: "high", methods: ["voice", "simulation"],
    evidence: ["Chooses appropriate API contracts", "Handles errors and validation", "Understands authentication and authorisation", "Considers compatibility"],
    seeds: {
      anchor: ["What would you consider when designing an API endpoint for creating a resource?"],
      probes: ["How would you make the operation safe to retry?"],
      application: ["A client retries the same request after a network timeout. How should the API behave?"],
      challenge: ["How would you evolve the contract without breaking existing clients?"]
    }
  },
  debugging_testing: {
    name: "Debugging and Testing", family: "technology",
    keywords: ["debug", "testing", "test cases", "unit test", "integration test", "logs", "production issue", "bug"],
    importance: "high", methods: ["voice", "simulation", "code"],
    evidence: ["Reproduces the issue", "Uses logs and evidence", "Identifies root cause", "Validates the fix with tests"],
    seeds: {
      anchor: ["Walk me through how you investigate a bug that you cannot reproduce locally."],
      probes: ["Which logs or measurements would you inspect first?"],
      application: ["The issue appears only under concurrent requests. What would you test?"],
      challenge: ["How would you prevent a regression and verify the fix safely?"]
    }
  },
  system_design: {
    name: "System Design", family: "technology",
    keywords: ["system design", "architecture", "scalability", "distributed", "reliability", "caching"],
    importance: "medium", methods: ["voice", "simulation"],
    evidence: ["Clarifies requirements", "Identifies components and data flow", "Explains scaling and reliability", "Discusses trade-offs"],
    seeds: {
      anchor: ["How would you design a service that receives and processes customer orders?"],
      probes: ["Where could bottlenecks or single points of failure occur?"],
      application: ["Traffic increases tenfold during a promotion. What changes first?"],
      challenge: ["What consistency, cost or reliability trade-off would you recommend?"]
    }
  },
  data_interpretation: {
    name: "Data Interpretation", family: "business",
    keywords: ["data analysis", "dashboard", "excel", "power bi", "tableau", "kpi", "metrics", "reporting"],
    importance: "high", methods: ["voice", "simulation"],
    evidence: ["Selects relevant measures", "Identifies anomalies", "Explains data limitations", "Translates findings into action"],
    seeds: {
      anchor: ["A business KPI drops unexpectedly. How would you investigate the change?"],
      probes: ["How would you distinguish a real change from a data-quality issue?"],
      application: ["Two dashboards show different values for the same KPI. What do you do?"],
      challenge: ["How would you present an uncertain finding to leadership?"]
    }
  },
  requirements_analysis: {
    name: "Requirements Analysis", family: "business",
    keywords: ["business analyst", "requirements", "user stories", "acceptance criteria", "elicitation", "functional requirement"],
    importance: "critical", methods: ["voice", "simulation"],
    evidence: ["Clarifies stakeholder needs", "Identifies ambiguity", "Documents testable requirements", "Manages scope and traceability"],
    seeds: {
      anchor: ["A client describes a feature request in vague terms. How would you turn it into requirements?"],
      probes: ["What questions would you ask to uncover hidden assumptions?"],
      application: ["The stakeholder changes the acceptance criteria midway. How do you handle it?"],
      challenge: ["Two stakeholders request conflicting outcomes. How do you resolve the conflict?"]
    }
  },
  process_analysis: {
    name: "Process Analysis", family: "business",
    keywords: ["process", "workflow", "operations", "supply chain", "logistics", "process improvement", "lean"],
    importance: "high", methods: ["voice", "simulation"],
    evidence: ["Maps current state", "Identifies bottlenecks", "Uses evidence to prioritise changes", "Defines measurable outcomes"],
    seeds: {
      anchor: ["How would you analyse a process that regularly misses its delivery target?"],
      probes: ["Which process measures would you collect before recommending a change?"],
      application: ["A process improvement reduces cost but increases turnaround time. How do you evaluate it?"],
      challenge: ["How would you pilot the change and know whether it worked?"]
    }
  },
  financial_acumen: {
    name: "Financial Acumen", family: "business",
    keywords: ["finance", "financial", "accounting", "fico", "sap", "reconciliation", "journal entry", "accounts payable", "accounts receivable"],
    importance: "high", methods: ["voice", "simulation"],
    evidence: ["Uses relevant financial concepts", "Explains transaction flow", "Identifies reconciliation issues", "Considers controls and audit trail"],
    seeds: {
      anchor: ["A financial posting does not balance with the source document. How would you investigate it?"],
      probes: ["Which accounts, documents and configuration points would you check?"],
      application: ["The same discrepancy appears across multiple company codes. How does that change your investigation?"],
      challenge: ["How would you resolve the issue while preserving controls and auditability?"]
    }
  },
  stakeholder_management: {
    name: "Stakeholder Management", family: "business",
    keywords: ["stakeholder", "client", "customer", "vendor", "cross-functional", "negotiation"],
    importance: "medium", methods: ["voice", "simulation"],
    evidence: ["Identifies stakeholder needs", "Sets expectations", "Communicates risks", "Documents decisions"],
    seeds: {
      anchor: ["Describe a situation where you had to align people with different priorities."],
      probes: ["How did you identify what mattered most to each stakeholder?"],
      application: ["A stakeholder requests a commitment that the team cannot meet. How do you respond?"],
      challenge: ["How would you keep trust while renegotiating the scope?"]
    }
  },
  prioritisation: {
    name: "Prioritisation", family: "business",
    keywords: ["priorit", "deadline", "resource", "capacity", "roadmap", "urgent", "backlog"],
    importance: "high", methods: ["voice", "simulation"],
    evidence: ["Compares impact and urgency", "Accounts for constraints", "Explains trade-offs", "Revisits priorities when facts change"],
    seeds: {
      anchor: ["You have three urgent requests and limited capacity. How do you decide what to do first?"],
      probes: ["What information would change your priority order?"],
      application: ["A critical new request arrives after work has started. What changes?"],
      challenge: ["How would you explain the work you are not doing and its risks?"]
    }
  },
  customer_orientation: {
    name: "Customer Orientation", family: "business",
    keywords: ["customer", "customer success", "support", "service", "sales", "account management", "customer experience"],
    importance: "medium", methods: ["voice", "simulation"],
    evidence: ["Clarifies customer impact", "Communicates clearly", "Takes ownership within role boundaries", "Balances urgency with policy"],
    seeds: {
      anchor: ["A customer reports a serious issue but cannot explain exactly what went wrong. How do you respond?"],
      probes: ["What would you communicate while the issue is still being investigated?"],
      application: ["The customer asks for a workaround that creates a security risk. What do you do?"],
      challenge: ["How would you follow up after the issue is resolved?"]
    }
  }
};

const IMPORTANCE_WEIGHT = { critical: 4, high: 3, medium: 2, low: 1 };
const SENIORITY_LEVEL = { intern: 1, entry: 1, junior: 2, mid: 3, senior: 4, lead: 4, executive: 4 };

function normaliseText(value) {
  return String(value || "").toLowerCase().replace(/\s+/g, " ").trim();
}

function inferJobFamily(text, requestedFamily) {
  if (requestedFamily === "technology" || requestedFamily === "business") return requestedFamily;
  const techTerms = ["software", "developer", "engineer", "java", "python", "data scientist", "devops", "cybersecurity", "cloud", "qa", "testing", "api"];
  const businessTerms = ["business analyst", "finance", "financial", "accounting", "sap", "sales", "operations", "hr ", "human resources", "customer success", "project manager", "consultant"];
  const tech = techTerms.filter(term => text.includes(term)).length;
  const business = businessTerms.filter(term => text.includes(term)).length;
  return business > tech ? "business" : "technology";
}

function analyseJobDescription({ title, description, jobFamily, seniority = "entry" }) {
  const cleanTitle = String(title || "").trim();
  const cleanDescription = String(description || "").trim();
  if (cleanTitle.length < 2) throw new Error("Job title must contain at least 2 characters.");
  if (cleanDescription.length < 40) throw new Error("Job description must contain at least 40 characters.");
  if (cleanDescription.length > 30000) throw new Error("Job description exceeds the 30,000 character limit.");
  if (!Object.prototype.hasOwnProperty.call(SENIORITY_LEVEL, seniority)) throw new Error("Unsupported seniority level.");

  const searchable = normaliseText(cleanTitle + " " + cleanDescription);
  const family = inferJobFamily(searchable, jobFamily);
  const selected = Object.entries(CATALOG).filter(([code, item]) => {
    if (item.family === "cross_functional") {
      return code === "problem_solving" || code === "communication" || code === "learning_agility" ||
        (item.keywords.some(k => searchable.includes(k)));
    }
    if (item.family !== family) return false;
    return item.keywords.some(k => searchable.includes(k)) ||
      (family === "technology" && ["java_programming","python_programming","data_structures_algorithms","debugging_testing","sql_databases"].includes(code)) ||
      (family === "business" && ["requirements_analysis","analytical_thinking","stakeholder_management","prioritisation"].includes(code));
  });

  const level = SENIORITY_LEVEL[seniority];
  const competencies = selected.slice(0, 12).map(([code, item], index) => ({
    code,
    name: item.name,
    importance: item.importance,
    minimumLevel: Math.max(1, Math.min(4, level + (item.importance === "critical" && level < 4 ? 0 : 0))),
    weight: IMPORTANCE_WEIGHT[item.importance] * 10,
    assessmentMethods: item.methods.slice(),
    evidenceCriteria: item.evidence.slice(),
    questionSeeds: structuredClone(item.seeds),
    sortOrder: index
  }));

  const warnings = [];
  if (competencies.length < 5) warnings.push("Few competencies matched the supplied description. Add more role responsibilities before approving this blueprint.");
  warnings.push("This is a rule-based draft. A hiring manager must review competency selection, weight, proficiency and evidence criteria.");
  if (!jobFamily) warnings.push("Job family was inferred from keywords; confirm that the selected family is correct.");

  return {
    schemaVersion: "1.0",
    source: "rule_based",
    jobFamily: family,
    jobTitle: cleanTitle,
    seniority,
    competencies,
    warnings,
    requiresHumanApproval: true
  };
}

function validateBlueprint(input) {
  if (!input || !Array.isArray(input.competencies)) {
    throw new Error("Blueprint competencies must be an array.");
  }
  if (input.competencies.length < 1 || input.competencies.length > 25) {
    throw new Error("Blueprint must contain between 1 and 25 competencies.");
  }

  const seen = new Set();
  const cleaned = input.competencies.map((item, index) => {
    if (!item || typeof item !== "object" || Array.isArray(item)) {
      throw new Error("Each competency must be an object.");
    }
    const code = String(item.code || "").trim();
    const definition = CATALOG[code];
    if (!definition) throw new Error("Unknown competency code: " + code);
    if (seen.has(code)) throw new Error("Duplicate competency: " + code);
    seen.add(code);

    const importance = item.importance || definition.importance;
    if (!Object.prototype.hasOwnProperty.call(IMPORTANCE_WEIGHT, importance)) {
      throw new Error("Invalid importance for " + code);
    }

    const methods = Array.isArray(item.assessmentMethods) ? item.assessmentMethods : definition.methods;
    const allowedMethods = new Set(["voice","code","simulation","case_study"]);
    if (!methods.length || methods.length > 4 ||
        methods.some(method => !allowedMethods.has(method)) ||
        new Set(methods).size !== methods.length) {
      throw new Error("Invalid assessment methods for " + code);
    }

    const minimumLevel = Number(item.minimumLevel ?? 3);
    const weight = Number(item.weight ?? 1);
    if (!Number.isInteger(minimumLevel) || minimumLevel < 1 || minimumLevel > 4) {
      throw new Error("Minimum level must be 1–4.");
    }
    if (!Number.isFinite(weight) || weight <= 0 || weight > 100) {
      throw new Error("Competency weight must be greater than 0 and at most 100.");
    }

    const evidenceCriteria = item.evidenceCriteria === undefined
      ? definition.evidence
      : item.evidenceCriteria;
    if (!Array.isArray(evidenceCriteria) || evidenceCriteria.length < 1 || evidenceCriteria.length > 12 ||
        evidenceCriteria.some(value => typeof value !== "string" || !value.trim() || value.length > 500)) {
      throw new Error("Evidence criteria must contain 1–12 text items, each at most 500 characters.");
    }

    const seeds = item.questionSeeds === undefined ? definition.seeds : item.questionSeeds;
    if (!seeds || typeof seeds !== "object" || Array.isArray(seeds)) {
      throw new Error("Question seeds must be an object.");
    }
    const questionSeeds = {};
    for (const key of ["anchor","probes","application","challenge"]) {
      const values = seeds[key] === undefined ? (definition.seeds[key] || []) : seeds[key];
      if (!Array.isArray(values) || values.length > 10 ||
          values.some(value => typeof value !== "string" || !value.trim() || value.length > 1200)) {
        throw new Error("Question seeds for " + key + " must contain up to 10 prompts of at most 1,200 characters.");
      }
      questionSeeds[key] = values;
    }
    if (questionSeeds.anchor.length === 0) {
      throw new Error("Every competency needs at least one anchor question.");
    }

    return {
      code, importance, minimumLevel, weight,
      assessmentMethods: [...methods],
      evidenceCriteria: [...evidenceCriteria],
      questionSeeds,
      sortOrder: Number.isInteger(item.sortOrder) ? item.sortOrder : index
    };
  });

  const total = cleaned.reduce((sum, item) => sum + item.weight, 0);
  if (total <= 0) throw new Error("Total blueprint weight must be greater than zero.");
  return cleaned;
}

module.exports = {
  CATALOG,
  analyseJobDescription,
  validateBlueprint,
  inferJobFamily
};
