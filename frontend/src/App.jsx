
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Session from "./pages/Session";
import Report from "./pages/Report";
import Problems from "./pages/Problems";
import CodingPlatform from "./pages/CodingPlatform";
import Transcription from "./pages/Transcription";
import ResumeInterview from "./pages/ResumeInterview";
import Analytics from "./pages/Analytics";
import EnterpriseWorkspace from "./v2/enterprise/EnterpriseWorkspace";
import CandidateInvitation from "./v2/candidate/CandidateInvitation";
import CandidateInterview from "./v2/candidate/CandidateInterview";

import DesktopLayout from "./components/DesktopLayout";
import { ThemeProvider } from "./context/ThemeContext";
import { AuthProvider } from "./context/AuthContext";

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Login />} />

            <Route path="/enterprise" element={<EnterpriseWorkspace />} />
            <Route path="/candidate/invite/:token" element={<CandidateInvitation />} />
            <Route path="/candidate/interview/:sessionId" element={<CandidateInterview />} />

            <Route
              path="/dashboard"
              element={
                <DesktopLayout title="Dashboard">
                  <Dashboard />
                </DesktopLayout>
              }
            />

            <Route
              path="/analytics"
              element={
                <DesktopLayout title="Analytics">
                  <Analytics />
                </DesktopLayout>
              }
            />

            <Route
              path="/session"
              element={
                <DesktopLayout title="Interview Session">
                  <Session />
                </DesktopLayout>
              }
            />

            <Route
              path="/problems"
              element={
                <DesktopLayout title="Practice Questions">
                  <Problems />
                </DesktopLayout>
              }
            />

            <Route
              path="/coding/:problemId"
              element={
                <DesktopLayout title="Coding Practice">
                  <CodingPlatform />
                </DesktopLayout>
              }
            />

            <Route
              path="/coding"
              element={<Navigate to="/problems" replace />}
            />

            <Route
              path="/transcription"
              element={
                <DesktopLayout title="Interview Transcription">
                  <Transcription />
                </DesktopLayout>
              }
            />

            <Route
              path="/resume-interview"
              element={
                <DesktopLayout title="Resume-Based AI Interview">
                  <ResumeInterview />
                </DesktopLayout>
              }
            />

            <Route
              path="/report/:sessionId"
              element={
                <DesktopLayout title="Session Report">
                  <Report />
                </DesktopLayout>
              }
            />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
