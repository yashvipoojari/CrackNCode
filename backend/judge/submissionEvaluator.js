
const { runTestCases } = require("./testCaseRunner");

const {
  getProblemTestCases,
  normalizeProblemId,
} = require("./problemTestCases");

async function evaluateSubmission({
  code,
  language,
  problemId,
}) {
  if (typeof code !== "string" || !code.trim()) {
    throw new Error("Please enter your solution.");
  }

  const supportedLanguages = [
    "python",
    "java",
    "cpp",
    "javascript",
  ];

  if (!supportedLanguages.includes(language)) {
    throw new Error("Unsupported programming language.");
  }

  if (!problemId) {
    throw new Error("Problem ID is required.");
  }

  const normalizedId = normalizeProblemId(problemId);

  const testCases = getProblemTestCases(normalizedId);

  if (!testCases.length) {
    throw new Error(
      `No test cases found for "${problemId}". Check the backend console for the loaded registry path and available problem IDs.`
    );
  }

  const evaluation = await runTestCases({
    code,
    language,
    problemId: normalizedId,
    testCases,
  });

  return {
    status: evaluation.status,
    passedTests: evaluation.passedTests,
    totalTests: evaluation.totalTests,
    executionTime: evaluation.executionTime || 0,
    results: evaluation.results || [],
  };
}

module.exports = evaluateSubmission;
