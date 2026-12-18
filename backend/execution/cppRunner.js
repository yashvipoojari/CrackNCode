
const path = require("path");
const fs = require("fs");

const {
  createWorkspace,
  cleanupWorkspace
} = require("./workspace");

const runProcess = require("./runProcess");

async function runCpp(
  code,
  input = "",
  timeout = 12000,
  files = [],
  options = {}
) {
  let workspace;

  try {
    workspace = createWorkspace(
      "interview-cpp-",
      files,
      options.mainFile || "main.cpp",
      code,
      options.mainFile || "main.cpp"
    );

    const compiler = process.env.CPP_COMPILER || "g++";

    const sourceFiles = workspace.files
      .filter(file => /\.(c|cc|cpp|cxx)$/i.test(file))
      .map(file =>
        path.isAbsolute(file)
          ? file
          : path.join(workspace.directory, file)
      );

    if (sourceFiles.length === 0) {
      throw new Error("No C++ source files found.");
    }

    const executable = path.join(
      workspace.directory,
      process.platform === "win32" ? "program.exe" : "program"
    );

    const compileArgs = [
      ...sourceFiles,
      "-std=c++17",
      "-O2",
      "-o",
      executable
    ];

    if (Array.isArray(options.includeDirs)) {
      for (const dir of options.includeDirs) {
        compileArgs.push("-I", dir);
      }
    }

    if (Array.isArray(options.libraryDirs)) {
      for (const dir of options.libraryDirs) {
        compileArgs.push("-L", dir);
      }
    }

    if (Array.isArray(options.libraries)) {
      for (const lib of options.libraries) {
        compileArgs.push(`-l${lib}`);
      }
    }

    const compilation = await runProcess(
      compiler,
      compileArgs,
      {
        cwd: workspace.directory,
        timeout
      }
    );

    if (!compilation.success) {
      return compilation;
    }

    if (!fs.existsSync(executable)) {
      throw new Error("Compiled executable was not created.");
    }

    return await runProcess(
      executable,
      [],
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
      error: error.message || "C++ execution failed.",
      executionTime: 0
    };

  } finally {
    if (workspace) {
      cleanupWorkspace(workspace.directory);
    }
  }
}

module.exports = runCpp;
