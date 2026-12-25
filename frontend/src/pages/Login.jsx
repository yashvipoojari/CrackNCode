
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

export default function Login() {
  const navigate = useNavigate();

  const { login, signup } = useAuth();
  const { theme: t, themeName, toggleTheme } = useTheme();

  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Password validation
  const passwordChecks = {
    length: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
  };

  const isPasswordStrong =
    Object.values(passwordChecks).every(Boolean);

  // Handle Login and Signup
  
const handleSubmit = async (e) => {
  e.preventDefault();
  setError("");
  setSubmitting(true);

  try {
    if (mode === "signup") {
      const data = await signup(email.trim(), password, name.trim());
      if (!data.session) {
        setError("Account created. Check your email to verify your address, then log in.");
        return;
      }
    } else {
      await login(email.trim(), password);
    }
    const redirect = new URLSearchParams(window.location.search).get("redirect");
    const safeRedirect = redirect && redirect.startsWith("/") && !redirect.startsWith("//")
      ? redirect
      : "/dashboard";
    navigate(safeRedirect);
  } catch (err) {
    console.error("Authentication error:", err);
    const message = err?.message || "";
    if (err?.name === "TypeError" && /fetch/i.test(message)) {
      setError("Cannot reach Supabase Auth. Verify the deployed Supabase URL and public key in Vercel, then redeploy.");
    } else if (/user already registered/i.test(message)) {
      setError("This email already has an account. Switch to Log In.");
    } else if (/invalid login credentials/i.test(message)) {
      setError("Email or password is incorrect. Please try again or reset your password.");
    } else if (/email not confirmed/i.test(message)) {
      setError("Please verify your email using the confirmation link before logging in.");
    } else {
      setError(message || "Authentication failed. Please try again.");
    }
  } finally {
    setSubmitting(false);
  }
};

  // Input styling
  const inputStyle = {
    width: "100%",
    padding: "14px",
    borderRadius: "8px",
    border: `1px solid ${t.border}`,
    background: t.inputBg || t.cardBg,
    color: t.text,
    fontSize: "15px",
    outline: "none",
    boxSizing: "border-box",
  };

  // Password requirement styling
  const requirementStyle = (passed) => ({
    color: passed ? "#22c55e" : "#ef4444",
    fontSize: "13px",
    margin: "7px 0",
  });

  return (
    <div
      style={{
        minHeight: "100vh",
        background: t.bg,
        color: t.text,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "30px 20px",
        position: "relative",
        boxSizing: "border-box",
      }}
    >
      {/* Theme Toggle */}
      <button
        type="button"
        onClick={toggleTheme}
        style={{
          position: "absolute",
          top: "30px",
          right: "30px",
          border: `1px solid ${t.border}`,
          borderRadius: "50%",
          width: "46px",
          height: "46px",
          background: t.cardBg,
          cursor: "pointer",
          fontSize: "20px",
        }}
      >
        {themeName === "dark" ? "☀️" : "🌙"}
      </button>

      {/* Authentication Card */}
      <div
        style={{
          width: "100%",
          maxWidth: "475px",
          padding: "45px 50px",
          background: t.cardBg,
          border: `1px solid ${t.border}`,
          borderRadius: "18px",
          boxShadow: "0 10px 35px rgba(0,0,0,0.12)",
          boxSizing: "border-box",
        }}
      >
        {/* Heading */}
        <h1
          style={{
            textAlign: "center",
            fontSize: "30px",
            margin: "0 0 10px",
          }}
        >
          {mode === "login" ? "Welcome Back" : "Create Account"}
        </h1>

        <p
          style={{
            textAlign: "center",
            color: t.subtext,
            marginBottom: "38px",
          }}
        >
          {mode === "login"
            ? "Log in to your account"
            : "Sign up to get started"}
        </p>

        {/* Error Message */}
        {error && (
          <p
            style={{
              color: "#ef4444",
              fontSize: "14px",
              marginBottom: "20px",
            }}
          >
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit}>

          {/* Full Name */}
          {mode === "signup" && (
            <div style={{ marginBottom: "22px" }}>
              <label style={{ display: "block", marginBottom: "10px" }}>
                Full Name
              </label>

              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                style={inputStyle}
              />
            </div>
          )}

          {/* Email */}
          <div style={{ marginBottom: "22px" }}>
            <label style={{ display: "block", marginBottom: "10px" }}>
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={inputStyle}
            />
          </div>

          {/* Password */}
          <div style={{ marginBottom: "22px" }}>
            <label style={{ display: "block", marginBottom: "10px" }}>
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={inputStyle}
            />

            {/* Password Checklist */}
            {mode === "signup" && (
              <div
                style={{
                  marginTop: "14px",
                  padding: "14px",
                  background: t.bg,
                  borderRadius: "8px",
                }}
              >
                <p
                  style={{
                    color: t.subtext,
                    fontSize: "13px",
                    margin: "0 0 10px",
                    fontWeight: "600",
                  }}
                >
                  Password requirements:
                </p>

                <p style={requirementStyle(passwordChecks.length)}>
                  {passwordChecks.length ? "✓" : "○"}
                  {" "}At least 8 characters
                </p>

                <p style={requirementStyle(passwordChecks.uppercase)}>
                  {passwordChecks.uppercase ? "✓" : "○"}
                  {" "}One uppercase letter (A-Z)
                </p>

                <p style={requirementStyle(passwordChecks.special)}>
                  {passwordChecks.special ? "✓" : "○"}
                  {" "}One special character (@, #, $, !)
                </p>

                <p
                  style={{
                    color: isPasswordStrong ? "#22c55e" : "#ef4444",
                    fontSize: "13px",
                    fontWeight: "bold",
                    margin: "12px 0 0",
                  }}
                >
                  {isPasswordStrong
                    ? "Strong password"
                    : "Password is not strong enough"}
                </p>
              </div>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={
              submitting ||
              (mode === "signup" && !isPasswordStrong)
            }
            style={{
              width: "100%",
              padding: "15px",
              border: "none",
              borderRadius: "8px",
              background:
                submitting || (mode === "signup" && !isPasswordStrong)
                  ? "#777"
                  : "linear-gradient(90deg, #8055f5, #ed4eb0)",
              color: "white",
              fontSize: "16px",
              fontWeight: "bold",
              cursor:
                submitting || (mode === "signup" && !isPasswordStrong)
                  ? "not-allowed"
                  : "pointer",
              marginTop: "8px",
            }}
          >
            {submitting
              ? "Please wait..."
              : mode === "login"
              ? "Log In"
              : "Create Account"}
          </button>
        </form>

        {/* Switch Login / Signup */}
        <p
          style={{
            textAlign: "center",
            marginTop: "35px",
            color: t.subtext,
            fontSize: "15px",
          }}
        >
          {mode === "login"
            ? "Don't have an account? "
            : "Already have an account? "}

          <span
            onClick={() => {
              setMode(mode === "login" ? "signup" : "login");
              setError("");
              setPassword("");
            }}
            style={{
              color: "#8055f5",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            {mode === "login" ? "Sign Up" : "Log In"}
          </span>
        </p>
      </div>
    </div>
  );
}
