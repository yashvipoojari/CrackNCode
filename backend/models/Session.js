const mongoose = require("mongoose");

const sessionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  speechLanguage: { type: String, default: "en-US" },
  codeLanguage: { type: String, default: "javascript" },
  transcript: { type: String, default: "" },
  finalCode: { type: String, default: "" },
  codeSnapshots: [
    {
      code: String,
      takenAt: String
    }
  ],
  codingScore: { type: Number, default: 0 },
  communicationScore: { type: Number, default: 0 },
  feedback: {
    strengths: [String],
    improvements: [String],
    summary: String
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Session", sessionSchema);