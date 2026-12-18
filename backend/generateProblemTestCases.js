
const fs = require("fs");
const path = require("path");

const sourcePath = path.resolve(
  __dirname,
  "../frontend/src/data/problems.js"
);

const outputPath = path.resolve(
  __dirname,
  "judge/problemTestCases.json"
);

function generateTestCases() {
  console.log("Reading problems.js...");

  if (!fs.existsSync(sourcePath)) {
    throw new Error(
      `Could not find problems file: ${sourcePath}`
    );
  }

  const source = fs.readFileSync(sourcePath, "utf8");

  // Extract the static problems array from the frontend file.
  const match = source.match(
    /const\s+problems\s*=\s*(\[[\s\S]*?\]);\s*export\s+const\s+PROBLEMS/
  );

  if (!match) {
    throw new Error(
      "Could not locate the problems array. Check the declaration and export in problems.js."
    );
  }

  let problems;

  try {
    problems = JSON.parse(match[1]);
  } catch (error) {
    throw new Error(
      `Could not parse problems.js as JSON-compatible data: ${error.message}`
    );
  }

  if (!Array.isArray(problems)) {
    throw new Error("The extracted problems data is not an array.");
  }

  const registry = {};
  let totalProblems = 0;
  let problemsWithTests = 0;
  let totalTestCases = 0;

  for (const problem of problems) {
    if (!problem.id) {
      console.warn("Skipping a problem without an ID.");
      continue;
    }

    totalProblems++;

    const testCases = Array.isArray(problem.testCases)
      ? problem.testCases
      : [];

    if (testCases.length === 0) {
      continue;
    }

    registry[problem.id] = testCases.map((testCase) => ({
      input: String(testCase.input ?? ""),
      expectedOutput: String(
        testCase.expectedOutput ?? testCase.output ?? ""
      )
    }));

    problemsWithTests++;
    totalTestCases += testCases.length;
  }

  fs.mkdirSync(path.dirname(outputPath), {
    recursive: true
  });

  fs.writeFileSync(
    outputPath,
    JSON.stringify(registry, null, 2),
    "utf8"
  );

  console.log("\nTest case registry generated successfully.");
  console.log("---------------------------------------------");
  console.log(`Total problems: ${totalProblems}`);
  console.log(`Problems with test cases: ${problemsWithTests}`);
  console.log(`Problems without test cases: ${totalProblems - problemsWithTests}`);
  console.log(`Total test cases: ${totalTestCases}`);
  console.log(`Output: ${outputPath}`);
}

try {
  generateTestCases();
} catch (error) {
  console.error("\nGeneration failed:");
  console.error(error.message);
  process.exit(1);
}
