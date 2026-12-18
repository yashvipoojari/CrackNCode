
const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/+$/, "");

const SUPPORTED_LANGUAGES = [
  "python",
  "java",
  "cpp",
  "javascript"
];

// Common API response handler
async function parseResponse(response) {
  const responseText = await response.text();
  let result;

  try {
    result = responseText ? JSON.parse(responseText) : {};
  } catch {
    const preview = responseText
      .replace(/\s+/g, " ")
      .slice(0, 300);

    throw new Error(
      `Backend returned a non-JSON response. ` +
      `HTTP ${response.status} ${response.statusText}. ` +
      `Response: ${preview || "(empty response)"}`
    );
  }

  if (!response.ok) {
    throw new Error(
      result.error ||
      result.message ||
      `Backend request failed: HTTP ${response.status}`
    );
  }

  if (
    typeof result !== "object" ||
    result === null ||
    Array.isArray(result)
  ) {
    throw new Error("Backend returned an unexpected response format.");
  }

  return result;
}

// POST requests to the backend
async function apiRequest(endpoint, payload) {
  let response;

  try {
    response = await fetch(`${API_URL}${endpoint}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify(payload)
    });
  } catch {
    throw new Error(
      `Cannot connect to backend at ${API_URL}. ` +
      "Check that the Express server is running on port 5000."
    );
  }

  return parseResponse(response);
}

// GET the problem-specific driver from the backend
export async function getProblemDriver(problemId, language) {
  if (!problemId) {
    throw new Error("Problem ID is required.");
  }

  if (!SUPPORTED_LANGUAGES.includes(language)) {
    throw new Error("Unsupported programming language.");
  }

  let response;

  try {
    response = await fetch(
      `${API_URL}/api/coding/driver/${encodeURIComponent(problemId)}/${encodeURIComponent(language)}`,
      {
        method: "GET",
        headers: {
          Accept: "application/json"
        }
      }
    );
  } catch {
    throw new Error(
      "Could not connect to the backend to load driver code."
    );
  }

  const result = await parseResponse(response);

  if (!result.success || !result.driver) {
    throw new Error(
      result.error ||
      "Driver code is not available for this problem and language."
    );
  }

  return result.driver;
}

// Validate code and language
function validateCode(code, language) {
  if (typeof code !== "string" || !code.trim()) {
    throw new Error("Please enter some code before running.");
  }

  if (!SUPPORTED_LANGUAGES.includes(language)) {
    throw new Error(
      "Unsupported language. Choose Python, Java, C++ or JavaScript."
    );
  }
}

// Run code
export async function runCode({
  code,
  language,
  input = "",
  problemId = null
}) {
  validateCode(code, language);

  const startTime = performance.now();

  const result = await apiRequest("/api/coding/run", {
    code,
    language,
    input,
    problemId
  });

  return {
    success: result.success === true,
    output: result.output || "",
    error: result.error || "",
    notice: result.notice || "",
    executionTime:
      result.executionTime ??
      Math.round(performance.now() - startTime)
  };
}

// Submit code for evaluation
// Test cases are stored and retrieved by the backend.
export async function submitCode({
  code,
  language,
  problemId,
  userId = null
}) {
  validateCode(code, language);

  if (!problemId) {
    throw new Error("Please select a coding problem.");
  }

  const result = await apiRequest("/api/coding/submit", {
    code,
    language,
    problemId,
    userId
  });

  return {
    success: result.success === true,
    submissionId: result.submissionId ?? null,
    status: result.status || "Unknown",
    passedTests: result.passedTests ?? 0,
    totalTests: result.totalTests ?? 0,
    executionTime: result.executionTime ?? 0,
    results: result.results || []
  };
}

// Supported programming languages
export function getSupportedLanguages() {
  return [
    { id: "python", name: "Python", extension: ".py" },
    { id: "java", name: "Java", extension: ".java" },
    { id: "cpp", name: "C++", extension: ".cpp" },
    { id: "javascript", name: "JavaScript", extension: ".js" }
  ];
}

// Default starter code
export function getStarterCode(language) {
  const starterCode = {
    python: `class Solution:
    def twoSum(self, nums, target):
        # Write your solution here
        pass
`,
    java: `import java.util.*;

class Solution {
    public int[] twoSum(int[] nums, int target) {
        // Write your solution here
        return new int[]{};
    }
}
`,
    cpp: `#include <vector>
using namespace std;

class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        // Write your solution here
        return {};
    }
};
`,
    javascript: `var twoSum = function(nums, target) {
    // Write your solution here
    return [];
};
`
  };

  return starterCode[language] || "";
}

// Format execution result
export function formatExecutionResult(result) {
  if (!result) {
    return "No execution result available.";
  }

  if (result.error) {
    return result.error;
  }

  return result.output ||
    "Program executed successfully with no output.";
}

// Format submission result
export function formatSubmissionResult(result) {
  if (!result) {
    return "No submission result available.";
  }

  return [
    `Status: ${result.status}`,
    `Test Cases Passed: ${result.passedTests}/${result.totalTests}`,
    `Execution Time: ${result.executionTime} ms`
  ].join("\n");
}

// Execute JavaScript code
export async function executeJavaScript(code, input = "") {
  return runCode({
    code,
    language: "javascript",
    input
  });
}
