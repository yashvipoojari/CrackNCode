require("dotenv").config();

const express = require("express");
const cors = require("cors");

const codingRoutes = require("./routes/coding");
const sessionRoutes = require("./routes/session");
const authRoutes = require("./routes/auth");
const aiRoutes = require("./routes/ai");

const app = express();

const resumeInterviewRoutes =
  require("./routes/resumeInterview");

// Allow the deployed Vercel frontend, configured frontend URLs,
// and local development. FRONTEND_URL may contain comma-separated origins.
const allowedOrigins = new Set([
  "https://crack-n-code.vercel.app",
  "http://localhost:5173",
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

app.use("/api/auth", authRoutes);
app.use("/api/coding", codingRoutes);
app.use("/api/session", sessionRoutes);
app.use("/api/ai", aiRoutes);

app.use(
  "/api/resume-interview",
  resumeInterviewRoutes
);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
