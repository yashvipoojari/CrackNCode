const path = require("path");

const {
  createWorkspace,
  cleanupWorkspace
} = require("./workspace");

const runProcess = require("./runProcess");

async function runJava(
  code,
  input = "",
  timeout = 12000,
  files = [],
  options = {}
) {
  let workspace;

  try {
    workspace = createWorkspace(
      "interview-java-",
      files,
      options.mainFile || "Main.java",
      code,
      options.mainFile || "Main.java"
    );

    const javaFiles = workspace.files.filter(
      (file) => file.toLowerCase().endsWith(".java")
    );

    if (!javaFiles.length) {
      throw new Error(
        "At least one .java source file is required."
      );
    }

    const classpath =
      options.classpath ||
      process.env.JAVA_CLASSPATH ||
      "";

    const compileArgs = [];

    if (classpath) {
      compileArgs.push("-cp", classpath);
    }

    compileArgs.push(...javaFiles);

    const compilation = await runProcess(
      "javac",
      compileArgs,
      {
        cwd: workspace.directory,
        timeout
      }
    );

    if (!compilation.success) {
      return {
        success: false,
        output: compilation.output,
        error:
          compilation.error ||
          "Java compilation failed.",
        executionTime: compilation.executionTime
      };
    }

    const mainClass = (
      options.mainClass ||
      path.basename(workspace.mainFile, ".java")
    ).replace(/\.java$/i, "");

    const runtimeClasspath = [
      workspace.directory,
      classpath
    ]
      .filter(Boolean)
      .join(path.delimiter);

    return await runProcess(
      "java",
      ["-cp", runtimeClasspath, mainClass],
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

module.exports = runJava;