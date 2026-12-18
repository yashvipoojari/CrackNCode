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
      throw new Error("At least one .java source file is required.");
    }

    const classpath =
      options.classpath ||
      process.env.JAVA_CLASSPATH ||
      "";

    const compiler = process.env.JAVA_COMPILER || "javac";
    const javaExecutable = process.env.JAVA_EXECUTABLE || "java";
    const compileArgs = [];

    if (classpath) {
      compileArgs.push("-cp", classpath);
    }

    compileArgs.push(...javaFiles);

    // Give javac its own compile budget; the execution timeout should apply
    // only after compilation succeeds.
    const compileTimeout = Math.max(
      Number(process.env.JAVA_COMPILE_TIMEOUT_MS) || 25000,
      Number(timeout) || 12000
    );

    const compilation = await runProcess(
      compiler,
      compileArgs,
      {
        cwd: workspace.directory,
        timeout: compileTimeout
      }
    );

    if (!compilation.success) {
      const compilerMissing =
        /Error code:\s*ENOENT/i.test(compilation.error || "");

      return {
        ...compilation,
        error: compilerMissing
          ? `Java compiler "${compiler}" is not installed in the backend runtime. Deploy the backend with backend/Dockerfile (OpenJDK 17) and redeploy the service.`
          : compilation.error || "Java compilation failed."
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

    const execution = await runProcess(
      javaExecutable,
      ["-cp", runtimeClasspath, mainClass],
      {
        cwd: workspace.directory,
        input,
        timeout
      }
    );

    if (
      !execution.success &&
      /Error code:\s*ENOENT/i.test(execution.error || "")
    ) {
      return {
        ...execution,
        error: `Java runtime "${javaExecutable}" is not installed in the backend environment. Deploy the backend with backend/Dockerfile (OpenJDK 17) and redeploy the service.`
      };
    }

    return execution;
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