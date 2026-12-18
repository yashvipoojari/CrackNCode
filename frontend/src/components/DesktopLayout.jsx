
import React from "react";
import {
  NavLink,
  useNavigate,
  useLocation,
} from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

function DesktopLayout({ title, children }) {
  const { user, logout } = useAuth();
  const { theme: t, themeName, toggleTheme } = useTheme();

  const navigate = useNavigate();
  const location = useLocation();

  const examModeActive =
    new URLSearchParams(location.search).get("exam") === "1";

  const isDark = themeName === "dark";

  const navItems = [
    { label: "Dashboard", path: "/dashboard" },
    { label: "Analytics", path: "/analytics" },
    { label: "Practice Questions", path: "/problems" },
    { label: "Practice Interview", path: "/transcription" },
    { label: "Resume AI Interview", path: "/resume-interview" },
  ];

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      navigate("/", { replace: true });
    }
  };

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        width: "100%",
        background: t.bg,
        color: t.text,
      }}
    >
      {/* SIDEBAR */}
      <aside
        style={{
          width: "230px",
          minWidth: "230px",
          height: "100vh",
          position: "sticky",
          top: 0,
          alignSelf: "flex-start",
          boxSizing: "border-box",
          background: t.panelBg,
          borderRight: `1px solid ${t.border}`,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          flexShrink: 0,
        }}
      >
        <div>
          {/* CRACKNCODE LOGO */}
          <div
            style={{
              width: "100%",
              minHeight: "90px",
              padding: "12px",
              boxSizing: "border-box",
              borderBottom: `1px solid ${t.border}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
            }}
          >
            <img
              src="/crackcode-logo.png"
              alt="CrackNCode"
              onError={(e) => {
                console.error(
                  "Logo not found. Check frontend/public/crackcode-logo.png"
                );
              }}
              style={{
                display: "block",
                width: "100%",
                maxWidth: "195px",
                height: "65px",
                objectFit: "contain",
                objectPosition: "center",
                background: "transparent",

                // Light theme: original purple logo.
                // Dark theme: bright white logo.
                filter: isDark
                  ? "brightness(0) invert(1)"
                  : "none",

                transition: "filter 0.3s ease",
              }}
            />
          </div>

          {/* NAVIGATION */}
          <nav
            style={{
              padding: "1rem 0.7rem",
              display: "flex",
              flexDirection: "column",
              gap: "7px",
            }}
          >
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={`${item.path}${examModeActive ? "?exam=1" : ""}`}
                style={({ isActive }) => ({
                  display: "flex",
                  alignItems: "center",
                  padding: "0.8rem",
                  borderRadius: "7px",
                  textDecoration: "none",
                  background: isActive ? t.hover : "transparent",
                  color: isActive ? t.accent : t.subtext,
                  fontSize: "0.88rem",
                  fontWeight: isActive ? 600 : 400,
                  transition: "all 0.2s ease",
                })}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* USER DETAILS AND LOGOUT */}
        <div
          style={{
            padding: "1rem",
            borderTop: `1px solid ${t.border}`,
            flexShrink: 0,
          }}
        >
          <div
            style={{
              fontSize: "0.78rem",
              color: t.faint,
              marginBottom: "0.6rem",
              overflowWrap: "anywhere",
            }}
          >
            {user?.user_metadata?.name ||
              user?.name ||
              user?.email ||
              ""}
          </div>

          <button
            type="button"
            onClick={handleLogout}
            style={{
              width: "100%",
              padding: "0.7rem",
              background: "transparent",
              border: `1px solid ${t.border}`,
              borderRadius: "6px",
              color: t.subtext,
              fontSize: "0.85rem",
              cursor: "pointer",
              transition: "all 0.2s ease",
            }}
          >
            Log out
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          minWidth: 0,
          width: "calc(100% - 230px)",
          background: t.bg,
        }}
      >
        {/* TOP HEADER */}
        <header
          style={{
            height: "55px",
            minHeight: "55px",
            boxSizing: "border-box",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 1.5rem",
            borderBottom: `1px solid ${t.border}`,
            background: t.panelBg,
            fontSize: "0.85rem",
            color: t.subtext,
          }}
        >
          <span>{title}</span>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            title="Toggle theme"
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "50%",
              border: `1px solid ${t.border}`,
              background: t.cardBg,
              color: t.text,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "17px",
              transition: "all 0.2s ease",
            }}
          >
            {isDark ? "☀" : "☾"}
          </button>
        </header>

        {/* PAGE CONTENT */}
        <div
          style={{
            flex: 1,
            minWidth: 0,
            width: "100%",
            background: t.bg,
            color: t.text,
            boxSizing: "border-box",
          }}
        >
          {children}
        </div>
      </main>
    </div>
  );
}

export default DesktopLayout;
