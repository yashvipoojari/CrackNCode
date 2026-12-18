
const express = require("express");
const router = express.Router();

const runPython = require("../execution/pythonRunner");
const runJava = require("../execution/javaRunner");
const runCpp = require("../execution/cppRunner");
const runJavaScript = require("../execution/javascriptRunner");

const evaluateSubmission = require("../judge/submissionEvaluator");

const {
  getDriver,
  buildExecutableCode
} = require("../judge/testCaseRunner");

const RUNNERS = {
  python: runPython,
  java: runJava,
  cpp: runCpp,
  javascript: runJavaScript
};

// Get driver availability.
router.get("/driver/:problemId/:language", (req, res) => {
  const { problemId, language } = req.params;

  if (!Object.prototype.hasOwnProperty.call(RUNNERS, language)) {
    return res.status(400).json({
      success: false,
      error: "Unsupported programming language."
    });
  }

  const driver = getDriver(problemId, language);

  if (!driver) {
    return res.status(404).json({
      success: false,
      available: false,
      error: `No driver is configured for ${problemId} in ${language}.`
    });
  }

  return res.json({
    success: true,
    available: true,
    driver
  });
});

// Run candidate code with custom input.
router.post("/run", async (req, res) => {
  try {
    const {
      code,
      language,
      input = "",
      problemId,
      files = [],
      mainFile,
      mainClass,
      classpath,
      libraries,
      includeDirs,
      libraryDirs
    } = req.body || {};

    if (!Object.prototype.hasOwnProperty.call(RUNNERS, language)) {
      return res.status(400).json({
        success: false,
        output: "",
        error: "Unsupported programming language.",
        executionTime: 0
      });
    }

    if (!problemId) {
      return res.status(400).json({
        success: false,
        output: "",
        error: "Problem ID is required.",
        executionTime: 0
      });
    }

    if (!Array.isArray(files)) {
      return res.status(400).json({
        success: false,
        output: "",
        error: "files must be an array.",
        executionTime: 0
      });
    }

    if (
      files.length === 0 &&
      (typeof code !== "string" || !code.trim())
    ) {
      return res.status(400).json({
        success: false,
        output: "",
        error: "Code is required.",
        executionTime: 0
      });
    }

    if (typeof input !== "string") {
      return res.status(400).json({
        success: false,
        output: "",
        error: "Input must be a string.",
        executionTime: 0
      });
    }

    // Attach the hidden driver automatically.
    const executableCode = buildExecutableCode(
      code,
      problemId,
      language
    );

    const runner = RUNNERS[language];

    const options = {
      mainFile,
      mainClass,
      classpath,
      libraries,
      includeDirs,
      libraryDirs
    };

    const result = await runner(
      executableCode,
      input,
      8000,
      files,
      options
    );

    return res.json({
      success: result.success === true,
      output: result.output || "",
      error: result.error || "",
      notice: "",
      executionTime: result.executionTime || 0
    });

  } catch (error) {
    return res.status(400).json({
      success: false,
      output: "",
      error: error.message || "Code execution failed.",
      executionTime: 0
    });
  }
});

// Submit candidate code against hidden test cases.
router.post("/submit", async (req, res) => {
  try {
    const {
      problemId,
      code,
      language
    } = req.body || {};

    if (typeof code !== "string" || !code.trim()) {
      return res.status(400).json({
        success: false,
        error: "Please enter your solution."
      });
    }

    if (!problemId) {
      return res.status(400).json({
        success: false,
        error: "Please select a problem."
      });
    }

    if (!Object.prototype.hasOwnProperty.call(RUNNERS, language)) {
      return res.status(400).json({
        success: false,
        error: "Unsupported programming language."
      });
    }

    if (!getDriver(problemId, language)) {
      return res.status(501).json({
        success: false,
        error: `No verified driver exists for ${problemId} in ${language}.`
      });
    }

    const result = await evaluateSubmission({
      problemId,
      code,
      language
    });

    return res.json({
      success: true,
      ...result
    });

  } catch (error) {
    return res.status(400).json({
      success: false,
      error: error.message || "Submission failed."
    });
  }
});

module.exports = router;
