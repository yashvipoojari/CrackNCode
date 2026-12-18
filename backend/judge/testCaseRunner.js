
const runPython = require("../execution/pythonRunner");
const runJava = require("../execution/javaRunner");
const runCpp = require("../execution/cppRunner");
const runJavaScript = require("../execution/javascriptRunner");

const RUNNERS = {
  python: runPython,
  java: runJava,
  cpp: runCpp,
  javascript: runJavaScript
};

// Hidden drivers for configured problems.
// Candidates should never need to write or see these.
function getDriver(problemId, language) {
  const drivers = {
    "two-sum": {
      python: `
import json

nums = list(map(int, input().split()))
target = int(input())

result = Solution().twoSum(nums, target)
print(json.dumps(result))
`,
      java: `
class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        String[] values = sc.nextLine().trim().split("\\\\s+");
        int[] nums = new int[values.length];

        for (int i = 0; i < values.length; i++) {
            nums[i] = Integer.parseInt(values[i]);
        }

        int target = Integer.parseInt(sc.nextLine().trim());

        int[] result = new Solution().twoSum(nums, target);
        System.out.println(Arrays.toString(result));
    }
}
`,
      cpp: `
int main() {
    string line;
    getline(cin, line);

    stringstream ss(line);
    vector<int> nums;
    int value;

    while (ss >> value) {
        nums.push_back(value);
    }

    int target;
    cin >> target;

    Solution solution;
    vector<int> result = solution.twoSum(nums, target);

    cout << "[";
    for (int i = 0; i < static_cast<int>(result.size()); i++) {
        if (i > 0) cout << ", ";
        cout << result[i];
    }
    cout << "]";

    return 0;
}
`,
      javascript: `
const fs = require("fs");

const lines = fs.readFileSync(0, "utf8").trim().split(/\\r?\\n/);
const nums = lines[0].trim().split(/\\s+/).map(Number);
const target = Number(lines[1]);

const result = twoSum(nums, target);
console.log(JSON.stringify(result));
`
    },

    "reverse-string": {
      python: `
s = input()
result = Solution().reverseString(s)
print(result)
`,
      java: `
class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine();

        String result = new Solution().reverseString(s);
        System.out.println(result);
    }
}
`,
      cpp: `
int main() {
    string s;
    getline(cin, s);

    Solution solution;
    string result = solution.reverseString(s);

    cout << result;
    return 0;
}
`,
      javascript: `
const fs = require("fs");
const s = fs.readFileSync(0, "utf8").replace(/\\r?\\n$/, "");

const result = reverseString(s);
console.log(result);
`
    },

    "valid-palindrome": {
      python: `
s = input()
result = Solution().isPalindrome(s)
print(str(result).lower())
`,
      java: `
class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine();

        boolean result = new Solution().isPalindrome(s);
        System.out.println(result);
    }
}
`,
      cpp: `
int main() {
    string s;
    getline(cin, s);

    Solution solution;
    bool result = solution.isPalindrome(s);

    cout << (result ? "true" : "false");
    return 0;
}
`,
      javascript: `
const fs = require("fs");
const s = fs.readFileSync(0, "utf8").replace(/\\r?\\n$/, "");

const result = isPalindrome(s);
console.log(String(result).toLowerCase());
`
    }
  };

  return drivers[problemId]?.[language] || null;
}

// Combines the candidate's solution with the hidden driver.
function buildExecutableCode(code, problemId, language) {
  const driver = getDriver(problemId, language);

  if (!driver) {
    throw new Error(
      `No driver is configured for ${problemId} in ${language}.`
    );
  }

  if (typeof code !== "string" || !code.trim()) {
    throw new Error("Code cannot be empty.");
  }

  const solution = code.trim();

  switch (language) {
    case "python":
      return `${solution}\n\n${driver}`;

    case "java":
      return `import java.util.*;\n\n${solution}\n\n${driver}`;

    case "cpp":
      return `#include <bits/stdc++.h>\nusing namespace std;\n\n${solution}\n\n${driver}`;

    case "javascript":
      return `${solution}\n\n${driver}`;

    default:
      throw new Error(`Unsupported language: ${language}`);
  }
}

function normalizeOutput(output) {
  return String(output ?? "")
    .trim()
    .replace(/\s+/g, " ")
    .replace(/,\s+/g, ",");
}

async function runTestCases({
  code,
  language,
  problemId,
  testCases
}) {
  const runner = RUNNERS[language];

  if (!runner) {
    throw new Error(`Unsupported language: ${language}`);
  }

  if (typeof code !== "string" || !code.trim()) {
    throw new Error("Code cannot be empty.");
  }

  if (!Array.isArray(testCases) || testCases.length === 0) {
    throw new Error("No test cases provided.");
  }

  // Build the complete program once.
  const fullCode = buildExecutableCode(
    code,
    problemId,
    language
  );

  const results = [];
  let passedTests = 0;
  let totalExecutionTime = 0;
  let finalStatus = "Accepted";

  for (let i = 0; i < testCases.length; i++) {
    const testCase = testCases[i];

    try {
      const result = await runner(
        fullCode,
        testCase.input
      );

      totalExecutionTime += result.executionTime || 0;

      if (!result.success) {
        const errorMessage = result.error || "Execution failed.";

        const isTimeout = errorMessage
          .toLowerCase()
          .includes("timed out");

        results.push({
          testCase: i + 1,
          passed: false,
          input: testCase.input,
          expectedOutput: testCase.expectedOutput,
          actualOutput: "",
          error: errorMessage
        });

        finalStatus = isTimeout
          ? "Time Limit Exceeded"
          : "Execution Error";

        break;
      }

      const actualOutput = normalizeOutput(result.output);
      const expectedOutput = normalizeOutput(
        testCase.expectedOutput
      );

      const passed = actualOutput === expectedOutput;

      results.push({
        testCase: i + 1,
        passed,
        input: testCase.input,
        expectedOutput: testCase.expectedOutput,
        actualOutput: result.output,
        error: null
      });

      if (passed) {
        passedTests++;
      } else {
        finalStatus = "Wrong Answer";
      }

    } catch (error) {
      results.push({
        testCase: i + 1,
        passed: false,
        input: testCase.input,
        expectedOutput: testCase.expectedOutput,
        actualOutput: "",
        error: error.message
      });

      finalStatus = "Execution Error";
      break;
    }
  }

  return {
    status: finalStatus,
    passedTests,
    totalTests: testCases.length,
    executionTime: totalExecutionTime,
    results
  };
}

module.exports = {
  runTestCases,
  getDriver,
  buildExecutableCode
};
