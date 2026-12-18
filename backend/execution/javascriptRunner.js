const {
  createWorkspace,
  cleanupWorkspace
} = require("./workspace");

const runProcess = require("./runProcess");

async function runJavaScript(
  code,
  input = "",
  timeout = 8000,
  files = [],
  options = {}
) {
  let workspace;

  try {
    workspace = createWorkspace(
      "interview-js-",
      files,
      options.mainFile || "main.js",
      code,
      options.mainFile || "main.js"
    );

    const nodeArgs = [];

    if (
      options.nodeArgs &&
      Array.isArray(options.nodeArgs)
    ) {
      nodeArgs.push(...options.nodeArgs);
    }

    nodeArgs.push(workspace.mainFile);

    return await runProcess(
      process.execPath,
      nodeArgs,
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

module.exports = runJavaScript;