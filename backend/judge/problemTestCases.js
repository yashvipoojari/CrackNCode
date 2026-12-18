
const fs = require("fs");
const path = require("path");

const registryPath = path.join(__dirname, "problemTestCases.json");

function loadRegistry() {
  if (!fs.existsSync(registryPath)) {
    throw new Error(
      `Test-case registry does not exist: ${registryPath}`
    );
  }

  const raw = fs.readFileSync(registryPath, "utf8");

  if (!raw.trim()) {
    throw new Error("problemTestCases.json is empty.");
  }

  let parsed;

  try {
    parsed = JSON.parse(raw);
  } catch (error) {
    throw new Error(
      `Invalid problemTestCases.json: ${error.message}`
    );
  }

  // Support either a direct object or a wrapped registry.
  const registry =
    parsed.problems ||
    parsed.registry ||
    parsed;

  if (
    !registry ||
    typeof registry !== "object" ||
    Array.isArray(registry)
  ) {
    throw new Error("Invalid test-case registry structure.");
  }

  console.log("[TEST CASES] Loaded:", registryPath);
  console.log("[TEST CASES] Available problem IDs:", Object.keys(registry));

  return registry;
}

const registry = loadRegistry();

function normalizeProblemId(problemId) {
  return String(problemId || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function getProblemTestCases(problemId) {
  const requestedId = normalizeProblemId(problemId);

  if (!requestedId) return [];

  // Direct match
  let problem = registry[requestedId];

  // Match IDs even if their separators differ
  if (!problem) {
    const matchingKey = Object.keys(registry).find(
      (key) =>
        normalizeProblemId(key) === requestedId
    );

    if (matchingKey) {
      problem = registry[matchingKey];
    }
  }

  // Support aliases
  if (!problem) {
    const aliases = {
      twosum: "two-sum",
      "two-sum-problem": "two-sum",
      reversestring: "reverse-string",
      "reverse-a-string": "reverse-string",
      validpalindrome: "valid-palindrome",
    };

    const alias = aliases[requestedId];

    if (alias) {
      problem = registry[alias];
    }
  }

  if (Array.isArray(problem)) {
    return problem;
  }

  if (Array.isArray(problem?.testCases)) {
    return problem.testCases;
  }

  if (Array.isArray(problem?.testcases)) {
    return problem.testcases;
  }

  console.error("[TEST CASES] No match found.");
  console.error("[TEST CASES] Requested ID:", problemId);
  console.error("[TEST CASES] Normalised ID:", requestedId);
  console.error("[TEST CASES] Registry path:", registryPath);
  console.error("[TEST CASES] Available IDs:", Object.keys(registry));

  return [];
}

function getProblemTestCaseStatus(problemId) {
  const testCases = getProblemTestCases(problemId);

  return {
    available: testCases.length > 0,
    count: testCases.length,
  };
}

module.exports = {
  getProblemTestCases,
  getProblemTestCaseStatus,
  normalizeProblemId,
};
