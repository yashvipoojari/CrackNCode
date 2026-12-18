const express = require("express");
const router = express.Router();
const Session = require("../models/Session");
const auth = require("../middleware/authMiddleware");

router.post("/", auth, async (req, res) => {
  try {
    const sessionData = { ...req.body, userId: req.user.userId };
    const session = await Session.create(sessionData);
    res.json({ id: session._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/user", auth, async (req, res) => {
  try {
    const sessions = await Session.find({ userId: req.user.userId }).sort({ createdAt: -1 });
    res.json(sessions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/:id", auth, async (req, res) => {
  try {
    const session = await Session.findById(req.params.id);
    if (!session) return res.status(404).json({ error: "Session not found" });
    res.json(session);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;