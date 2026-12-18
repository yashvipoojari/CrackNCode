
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


app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173"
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
  console.log(`Backend running on http://localhost:${PORT}`);
});

