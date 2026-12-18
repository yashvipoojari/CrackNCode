
const {
  createWorkspace,
  cleanupWorkspace
} = require("./workspace");

const runProcess = require("./runProcess");

async function runPython(
  code,
  input = "",
  timeout = 8000,
  files = [],
  options = {}
) {
  let workspace;

  try {
    workspace = createWorkspace(
      "interview-python-",
      files,
      options.mainFile || "main.py",
      code,
      options.mainFile || "main.py"
    );

    const python =
      process.env.PYTHON_EXECUTABLE ||
      (process.platform === "win32" ? "py" : "python3");

    return await runProcess(
      python,
      ["-u", workspace.mainFile],
      {
        cwd: workspace.directory,
        input,
        timeout
      }
    );

  } catch (error) {
    return {
      success: false,
      output: "",
      error: error.message,
      executionTime: 0
    };

  } finally {
    if (workspace) {
      cleanupWorkspace(workspace.directory);
    }
  }
}

module.exports = runPython;
