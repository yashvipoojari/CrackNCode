const { getSupabaseConfig } = require("../infra/supabase-rest");

module.exports = async function requireSupabaseUser(req, res, next) {
  try {
    const token = (req.get("authorization") || "").replace(/^Bearer\s+/i, "").trim();
    if (!token) return res.status(401).json({ error: "Sign in is required." });

    const { url, anonKey } = getSupabaseConfig();
    const response = await fetch(url + "/auth/v1/user", {
      headers: {
        apikey: anonKey,
        Authorization: "Bearer " + token
      }
    });

    if (!response.ok) {
      return res.status(401).json({ error: "Your session is invalid or expired. Please sign in again." });
    }

    const user = await response.json();
    if (!user || !user.id) {
      return res.status(401).json({ error: "Supabase did not return a valid user." });
    }

    req.supabaseUser = user;
    req.supabaseAccessToken = token;
    next();
  } catch (error) {
    const status = error.status || 503;
    res.status(status).json({ error: error.message || "Authentication service is unavailable." });
  }
};
