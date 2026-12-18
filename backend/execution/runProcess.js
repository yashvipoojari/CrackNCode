
const { spawn } = require("child_process");
const os = require("os");

const MAX_OUTPUT_BYTES = 1024 * 1024;

function runProcess(command, args = [], options = {}) {
  const {
    cwd,
    input = "",
    timeout = 8000,
    env = process.env
  } = options;

  return new Promise(resolve => {
    const startedAt = Date.now();

    let stdout = "";
    let stderr = "";
    let finished = false;
    let timedOut = false;
    let outputLimitReached = false;
    let child;
    let timer;

    const finish = result => {
      if (finished) return;

      finished = true;

      if (timer) clearTimeout(timer);

      resolve({
        ...result,
        executionTime: Date.now() - startedAt
      });
    };

    // Do not pass backend secrets (database URLs, JWT secrets, API keys)
    // into programs submitted by users. Keep only OS/runtime variables needed
    // by Python, Java, C++ and Node.
    const allowedEnvironmentKeys = [
      "PATH",
      "PATHEXT",
      "SYSTEMROOT",
      "WINDIR",
      "JAVA_HOME",
      "LANG",
      "LC_ALL",
      "TMP",
      "TEMP",
      "TMPDIR",
      "TZ",
      "PYTHONIOENCODING"
    ];
    const safeEnv = {};
    for (const key of allowedEnvironmentKeys) {
      if (typeof env?.[key] === "string") safeEnv[key] = env[key];
    }
    if (!safeEnv.PATH && process.env.PATH) safeEnv.PATH = process.env.PATH;
    safeEnv.HOME = cwd || os.tmpdir();
    safeEnv.TMPDIR = safeEnv.TMPDIR || cwd || os.tmpdir();
    safeEnv.TMP = safeEnv.TMP || cwd || os.tmpdir();
    safeEnv.TEMP = safeEnv.TEMP || cwd || os.tmpdir();

    try {
      child = spawn(command, args, {
        cwd,
        env: safeEnv,
        windowsHide: true,
        stdio: ["pipe", "pipe", "pipe"]
      });
    } catch (error) {
      finish({
        success: false,
        output: "",
        error: [
          `Unable to start process: ${command}`,
          `Code: ${error.code || "unknown"}`,
          `Message: ${error.message}`,
          `Working directory: ${cwd || process.cwd()}`
        ].join("\n")
      });

      return;
    }

    timer = setTimeout(() => {
      timedOut = true;
      child.kill();

      setTimeout(() => {
        if (!finished) child.kill("SIGKILL");
      }, 500);
    }, Math.max(500, Math.min(Number(timeout) || 8000, 30000)));

    const append = (current, chunk) => {
      const next = current + chunk.toString();

      if (Buffer.byteLength(next, "utf8") > MAX_OUTPUT_BYTES) {
        outputLimitReached = true;
        child.kill();

        return current + "\n[Output truncated: 1 MB limit reached]\n";
      }

      return next;
    };

    child.stdout.on("data", chunk => {
      stdout = append(stdout, chunk);
    });

    child.stderr.on("data", chunk => {
      stderr = append(stderr, chunk);
    });

    child.on("error", error => {
      finish({
        success: false,
        output: stdout,
        error: [
          `Unable to launch: ${command}`,
          `Error code: ${error.code || "unknown"}`,
          `System call: ${error.syscall || "unknown"}`,
          `Path: ${error.path || command}`,
          `Message: ${error.message}`,
          `Working directory: ${cwd || process.cwd()}`
        ].join("\n")
      });
    });

    child.on("close", (exitCode, signal) => {
      if (timedOut) {
        finish({
          success: false,
          output: stdout,
          error: "Execution timed out."
        });
        return;
      }

      if (outputLimitReached) {
        finish({
          success: false,
          output: stdout,
          error: "Output limit exceeded."
        });
        return;
      }

      finish({
        success: exitCode === 0 && !signal,
        output: stdout,
        error:
          stderr ||
          (signal ? `Process terminated (${signal}).` : "")
      });
    });

    child.stdin.on("error", () => {});
    child.stdin.end(input);
  });
}

module.exports = runProcess;
