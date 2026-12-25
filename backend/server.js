require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { spawnSync } = require("child_process");

const codingRoutes = require("./routes/coding");
const sessionRoutes = require("./routes/session");
const authRoutes = require("./routes/auth");
const aiRoutes = require("./routes/ai");

const app = express();

const resumeInterviewRoutes =
  require("./routes/resumeInterview");
const v2Routes = require("./v2/routes");

// Allow the deployed Vercel frontend, configured frontend URLs,
// and local development. FRONTEND_URL may contain comma-separated origins.
const allowedOrigins = new Set([
  "https://crack-n-code.vercel.app",
  "http://localhost:5173",
  "http://localhost:5174",
  "http://localhost:5175",
  ...(process.env.FRONTEND_URL || "")
    .split(",")
    .map((origin) => origin.trim().replace(/\/$/, ""))
    .filter(Boolean)
]);

app.use(
  cors({
    origin(origin, callback) {
      // Requests without an Origin header (health checks/server-to-server)
      // are not browser cross-origin requests.
      if (!origin || allowedOrigins.has(origin.replace(/\/$/, ""))) {
        return callback(null, true);
      }
      return callback(new Error("Origin not allowed by CORS"));
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "Accept"]
  })
);

app.use(express.json({ limit: "1mb" }));

app.get("/", (req, res) => {
  res.json({
    message: "Interview Coach Backend is running."
  });
});

// Reports which execution toolchains are actually available in this backend
// container. This endpoint does not expose environment-variable values.
function commandAvailable(command, args = []) {
  try {
    const result = spawnSync(command, args, {
      stdio: "ignore",
      timeout: 3000,
      windowsHide: true
    });
    return !result.error && result.status === 0;
  } catch {
    return false;
  }
}

app.get("/api/health/runtime", (req, res) => {
  const runtimes = {
    javaCompiler: commandAvailable(process.env.JAVA_COMPILER || "javac", ["-version"]),
    javaRuntime: commandAvailable(process.env.JAVA_EXECUTABLE || "java", ["-version"]),
    python: commandAvailable(process.env.PYTHON_EXECUTABLE || (process.platform === "win32" ? "py" : "python3"), ["--version"]),
    cppCompiler: commandAvailable(process.env.CPP_COMPILER || "g++", ["--version"])
  };

  const ready = Object.values(runtimes).every(Boolean);
  res.status(ready ? 200 : 503).json({
    status: ready ? "ready" : "toolchain_missing",
    runtimes
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/coding", codingRoutes);
app.use("/api/session", sessionRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/v2", v2Routes);

app.use(
  "/api/resume-interview",
  resumeInterviewRoutes
);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
