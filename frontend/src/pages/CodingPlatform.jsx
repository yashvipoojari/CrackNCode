import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";

import problems from "../data/problems";
import CodeEditor from "../components/codeEditor/CodeEditor";
import OutputPanel from "../components/codeEditor/OutputPanel";
import { runCode, submitCode } from "../utils/codeRunner";
import { getProblemSolution } from "../utils/solutionService";
import { supabase } from "../supabase";
import { recordDashboardActivity } from "../utils/dashboardActivity";
import {
  loadUserSolutionProgress,
  saveUserSolutionProgress,
  resetUserSolutionProgress,
} from "../utils/solutionProgressService";
import { useTheme } from "../context/ThemeContext";
import "../styles/CodingPlatform.css";

const SOLUTION_DURATION = 120;

function CodingPlatform() {
  const { problemId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const examMode = queryParams.get("exam") === "1";
  const restartExamOnLoad = examMode && queryParams.get("restart") === "1";
  const { themeName } = useTheme();

  const selectedProblem = problems.find((problem) => problem.id === problemId);
  const problemOpenedAtRef = useRef(Date.now());

  useEffect(() => {
    problemOpenedAtRef.current = Date.now();
    if (!selectedProblem) return;
    recordDashboardActivity({ activityType: "problem_opened", problemId: selectedProblem.id, problemTitle: selectedProblem.title, difficulty: selectedProblem.difficulty }).catch((e) => console.error("Dashboard activity:", e));
  }, [problemId]);

  const [language, setLanguage] = useState("");
  const [code, setCode] = useState("");
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [executionTime, setExecutionTime] = useState(null);
  const [submission, setSubmission] = useState(null);

  // Exam Mode state is persisted per authenticated Supabase user.
  const [examAttempt, setExamAttempt] = useState(null);
  const [examLoading, setExamLoading] = useState(false);
  const [examRemainingSeconds, setExamRemainingSeconds] = useState(0);
  const [examExtraTimePrompt, setExamExtraTimePrompt] = useState(false);
  const [examExtraMinutes, setExamExtraMinutes] = useState("10");
  const [examSaving, setExamSaving] = useState(false);
  const examPromptShownRef = useRef(false);

  const examBaseSeconds =
    ({ Easy: 30, Medium: 60, Hard: 90 }[selectedProblem?.difficulty] || 30) * 60;

  // Interview stopwatch
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const timerStartedAtRef = useRef(null);
  const timerBaseSecondsRef = useRef(0);

  // Solution access belongs to the current attempt, not permanently to a problem ID.
  const [attemptNumber, setAttemptNumber] = useState(1);
  const [solutionViewed, setSolutionViewed] = useState(false);
  const [solutionProgressLoaded, setSolutionProgressLoaded] = useState(false);
  const [solutionProgressUserId, setSolutionProgressUserId] = useState(null);
  const [solutionViewsUsed, setSolutionViewsUsed] = useState(0);
  const [solutionAttemptsAfterViewed, setSolutionAttemptsAfterViewed] = useState(0);
  const [solutionProgressSolved, setSolutionProgressSolved] = useState(false);
  const [solutionOpen, setSolutionOpen] = useState(false);
  const [solutionExpired, setSolutionExpired] = useState(false);
  const [solutionRemainingSeconds, setSolutionRemainingSeconds] =
    useState(SOLUTION_DURATION);
  const [solution, setSolution] = useState(null);
  const [solutionLoading, setSolutionLoading] = useState(false);
  const [solutionError, setSolutionError] = useState("");

  const solutionStartedAtRef = useRef(null);
  const solutionBaseSecondsRef = useRef(SOLUTION_DURATION);
  const solutionLastPersistedAtRef = useRef(0);

  // A different problem is a new attempt. No sessionStorage is used.
  useEffect(() => {
    if (!selectedProblem) return;

    // Require a language choice for every new problem.
    setLanguage("");
    setCode("");
    setInput(selectedProblem.testCases?.[0]?.input || "");
    setOutput("");
    setError("");
    setExecutionTime(null);
    setSubmission(null);
    setIsRunning(false);

    setExamAttempt(null);
    setExamLoading(false);
    setExamRemainingSeconds(0);
    setExamExtraTimePrompt(false);
    setExamExtraMinutes("10");
    examPromptShownRef.current = false;

    setElapsedSeconds(0);
    setIsTimerRunning(false);
    timerStartedAtRef.current = null;
    timerBaseSecondsRef.current = 0;

    setAttemptNumber((number) => number + 1);
    setSolutionProgressLoaded(false);
    setSolutionProgressUserId(null);
    setSolutionViewed(false);
    setSolutionViewsUsed(0);
    setSolutionAttemptsAfterViewed(0);
    setSolutionProgressSolved(false);
    setSolutionOpen(false);
    setSolutionExpired(false);
    setSolutionRemainingSeconds(SOLUTION_DURATION);
    solutionBaseSecondsRef.current = SOLUTION_DURATION;
    solutionStartedAtRef.current = null;
    setSolution(null);
    setSolutionLoading(false);
    setSolutionError("");

    let cancelled = false;
    const restoreUserSolutionProgress = async () => {
      try {
        const progress = await loadUserSolutionProgress(problemId);
        if (cancelled) return;
        setSolutionProgressUserId(progress.user_id);
        setSolutionViewed(Boolean(progress.viewed));
        setSolutionViewsUsed(Number(progress.views_used) || 0);
        setSolutionAttemptsAfterViewed(
          Number(progress.attempts_after_solution) || 0
        );
        setSolutionProgressSolved(Boolean(progress.solved));
        setSolutionExpired(Boolean(progress.expired));
        const remaining = Math.max(
          0,
          Math.min(SOLUTION_DURATION, Number(progress.remaining_seconds ?? SOLUTION_DURATION))
        );
        setSolutionRemainingSeconds(remaining);
        solutionBaseSecondsRef.current = remaining;
      } catch (progressError) {
        if (!cancelled) {
          setSolutionError(
            progressError.message || "Could not load your saved solution progress."
          );
        }
      } finally {
        if (!cancelled) setSolutionProgressLoaded(true);
      }
    };

    restoreUserSolutionProgress();
    return () => {
      cancelled = true;
    };
  }, [problemId]); // eslint-disable-line react-hooks/exhaustive-deps

  // Load this user's attempt from Supabase when Exam Mode is active.
  useEffect(() => {
    if (!examMode || !selectedProblem) {
      setExamAttempt(null);
      setExamLoading(false);
      return undefined;
    }

    let cancelled = false;

    const loadExamAttempt = async () => {
      setExamLoading(true);
      try {
        const { data: authData, error: authError } = await supabase.auth.getUser();
        if (authError) throw authError;
        const user = authData?.user;
        if (!user) throw new Error("Please sign in to use Exam Mode.");

        const { data: existing, error: readError } = await supabase
          .from("problem_exam_attempts")
          .select("*")
          .eq("user_id", user.id)
          .eq("problem_id", selectedProblem.id)
          .maybeSingle();
        if (readError) throw readError;

        let attempt = existing;
        if (!attempt) {
          const { data: created, error: insertError } = await supabase
            .from("problem_exam_attempts")
            .insert({
              user_id: user.id,
              problem_id: String(selectedProblem.id),
              difficulty: selectedProblem.difficulty,
              status: "in_progress",
              started_at: new Date().toISOString(),
              extra_seconds: 0,
            })
            .select("*")
            .single();
          if (insertError) throw insertError;
          attempt = created;
        } else if (restartExamOnLoad) {
          const now = new Date().toISOString();
          const { data: restarted, error: restartError } = await supabase
            .from("problem_exam_attempts")
            .update({
              difficulty: selectedProblem.difficulty,
              status: "in_progress",
              started_at: now,
              extra_seconds: 0,
              updated_at: now,
            })
            .eq("user_id", user.id)
            .eq("problem_id", String(selectedProblem.id))
            .select("*")
            .single();
          if (restartError) throw restartError;
          attempt = restarted;
        }

        if (cancelled) return;
        setExamAttempt(attempt);
        setExamExtraTimePrompt(false);
        examPromptShownRef.current = false;

        // The restart flag is one-time. A refresh should resume this attempt.
        if (restartExamOnLoad) {
          navigate(location.pathname + "?exam=1", { replace: true });
        }
      } catch (err) {
        if (!cancelled) setError(err.message || "Could not load Exam Mode attempt.");
      } finally {
        if (!cancelled) setExamLoading(false);
      }
    };

    loadExamAttempt();
    return () => { cancelled = true; };
  }, [examMode, problemId]);

  // Fixed countdown: refreshing the page does not reset the user's attempt.
  useEffect(() => {
    if (!examMode || !examAttempt || examAttempt.status !== "in_progress") return undefined;

    const updateExamTimer = () => {
      const startedAt = new Date(examAttempt.started_at).getTime();
      const allowedSeconds = examBaseSeconds + Number(examAttempt.extra_seconds || 0);
      const elapsed = Math.floor((Date.now() - startedAt) / 1000);
      const remaining = Math.max(0, allowedSeconds - elapsed);
      setExamRemainingSeconds(remaining);

      if (remaining <= 0 && !examPromptShownRef.current) {
        examPromptShownRef.current = true;
        setExamExtraTimePrompt(true);
      }
    };

    updateExamTimer();
    const intervalId = window.setInterval(updateExamTimer, 1000);
    return () => window.clearInterval(intervalId);
  }, [examMode, examAttempt, examBaseSeconds]);

  // Interview stopwatch: Start resumes, Stop pauses, Reset returns to zero.
  useEffect(() => {
    if (!isTimerRunning || timerStartedAtRef.current === null) return;

    const updateTimer = () => {
      const elapsed = Math.floor(
        (Date.now() - timerStartedAtRef.current) / 1000
      );
      setElapsedSeconds(timerBaseSecondsRef.current + elapsed);
    };

    updateTimer();
    const intervalId = window.setInterval(updateTimer, 250);
    return () => window.clearInterval(intervalId);
  }, [isTimerRunning]);

  // Solution countdown runs only while the solution panel is open.
  useEffect(() => {
    if (
      !solutionOpen ||
      !solutionProgressLoaded ||
      solutionExpired ||
      solutionRemainingSeconds <= 0
    ) {
      return;
    }

    const startedAt = Date.now();
    solutionStartedAtRef.current = startedAt;
    const startingSeconds = solutionBaseSecondsRef.current;

    const updateCountdown = () => {
      const elapsed = Math.floor((Date.now() - startedAt) / 1000);
      const remaining = Math.max(0, startingSeconds - elapsed);

      setSolutionRemainingSeconds(remaining);

      const now = Date.now();
      if (
        remaining > 0 &&
        now - solutionLastPersistedAtRef.current >= 5000
      ) {
        solutionLastPersistedAtRef.current = now;
        saveUserSolutionProgress(problemId, {
          viewed: true,
          views_used: Math.max(1, solutionViewsUsed),
          remaining_seconds: remaining,
          expired: false,
          attempts_after_solution: solutionAttemptsAfterViewed,
          solved: solutionProgressSolved,
        }, solutionProgressUserId).catch((saveError) => {
          console.error("Could not checkpoint solution progress:", saveError);
        });
      }

      if (remaining === 0) {
        setSolutionExpired(true);
        setSolutionOpen(false);
        setSolutionViewed(true);
        solutionStartedAtRef.current = null;
        solutionBaseSecondsRef.current = 0;
        setSolution(null);
        saveUserSolutionProgress(problemId, {
          viewed: true,
          views_used: Math.max(1, solutionViewsUsed),
          remaining_seconds: 0,
          expired: true,
          attempts_after_solution: solutionAttemptsAfterViewed,
          solved: solutionProgressSolved,
        }, solutionProgressUserId).catch((saveError) => {
          console.error("Could not save expired solution progress:", saveError);
        });
      }
    };

    updateCountdown();
    const intervalId = window.setInterval(updateCountdown, 250);

    return () => {
      window.clearInterval(intervalId);

      // A deliberate new attempt or expiry invalidates the old timer.
      // In that case its cleanup must not overwrite the fresh 02:00 state.
      if (solutionStartedAtRef.current !== startedAt) return;

      // Pause and preserve the exact remaining time when the panel closes.
      const elapsed = Math.floor((Date.now() - startedAt) / 1000);
      const remaining = Math.max(0, startingSeconds - elapsed);

      solutionBaseSecondsRef.current = remaining;
      solutionStartedAtRef.current = null;
      setSolutionRemainingSeconds(remaining);

      saveUserSolutionProgress(problemId, {
        viewed: true,
        views_used: Math.max(1, solutionViewsUsed),
        remaining_seconds: remaining,
        expired: remaining === 0,
        attempts_after_solution: solutionAttemptsAfterViewed,
        solved: solutionProgressSolved,
      }, solutionProgressUserId).catch((saveError) => {
        console.error("Could not save paused solution progress:", saveError);
      });

      if (remaining === 0) {
        setSolutionExpired(true);
        setSolutionOpen(false);
        setSolution(null);
      }
    };
  }, [
    solutionOpen,
    solutionExpired,
    solutionProgressLoaded,
    problemId,
    solutionViewsUsed,
    solutionAttemptsAfterViewed,
    solutionProgressSolved,
    solutionProgressUserId,
  ]);

  // Load the solution for the currently selected language.
  // This is the only place where solution data is fetched.
  useEffect(() => {
    if (!solutionOpen || !language || solutionExpired) return;

    let cancelled = false;

    const loadSolution = async () => {
      setSolutionLoading(true);
      setSolutionError("");
      setSolution(null);
  
      try {
        const result = await getProblemSolution(problemId, language);
        if (!cancelled) setSolution(result);
      } catch (err) {
        if (!cancelled) {
          setSolutionError(err.message || "Could not load the solution.");
        }
      } finally {
        if (!cancelled) setSolutionLoading(false);
      }
    };

    loadSolution();

    return () => {
      cancelled = true;
    };
  }, [problemId, language, solutionOpen, solutionExpired, attemptNumber]);

  const handleStartTimer = () => {
    if (isTimerRunning) return;
    timerBaseSecondsRef.current = elapsedSeconds;
    timerStartedAtRef.current = Date.now();
    setIsTimerRunning(true);
  };

  const handleStopTimer = () => {
    if (!isTimerRunning || timerStartedAtRef.current === null) return;

    const elapsed = Math.floor(
      (Date.now() - timerStartedAtRef.current) / 1000
    );
    const total = timerBaseSecondsRef.current + elapsed;

    timerBaseSecondsRef.current = total;
    timerStartedAtRef.current = null;
    setElapsedSeconds(total);
    setIsTimerRunning(false);
  };

  const handleResetTimer = () => {
    timerBaseSecondsRef.current = 0;
    setElapsedSeconds(0);
    timerStartedAtRef.current = isTimerRunning ? Date.now() : null;
  };

  const handleCodeChange = (newCode) => setCode(newCode);

  const handleLanguageChange = (newLanguage) => {
    if (!selectedProblem || !newLanguage) return;

    const starterCode = selectedProblem.starterCode?.[newLanguage] || "";
    setLanguage(newLanguage);
    setCode(starterCode);
    setOutput("");
    setError("");
    setExecutionTime(null);
    setSubmission(null);
  };

  const handleOpenSolution = async () => {
    if (!solutionProgressLoaded) {
      setError("Loading your saved solution progress. Please try again.");
      return;
    }
    if (!language) {
      setError("Choose a programming language first.");
      return;
    }
    if (solutionExpired || solutionRemainingSeconds <= 0) return;

    const firstView = !solutionViewed;
    const nextViewsUsed = firstView ? Math.max(1, solutionViewsUsed + 1) : solutionViewsUsed;

    try {
      if (firstView) {
        await saveUserSolutionProgress(problemId, {
          viewed: true,
          views_used: nextViewsUsed,
          remaining_seconds: solutionRemainingSeconds,
          expired: false,
          attempts_after_solution: solutionAttemptsAfterViewed,
          solved: solutionProgressSolved,
        }, solutionProgressUserId);
      }
      setSolutionViewsUsed(nextViewsUsed);
      setError("");
      setSolutionError("");
      setSolutionViewed(true);
      setSolutionOpen(true);
      recordDashboardActivity({ activityType: "solution_viewed", problemId: selectedProblem.id, problemTitle: selectedProblem.title, difficulty: selectedProblem.difficulty }).catch((e) => console.error("Dashboard activity:", e));
    } catch (progressError) {
      setError(
        progressError.message || "Could not save your solution access. Please try again."
      );
    }
  };

  const handleCloseSolution = () => {
    setSolutionOpen(false);
  };



  // Explicitly starting the question again grants a fresh allowance.
  const handleStartNewAttempt = async () => {
    if (examMode && examAttempt) {
      try {
        setExamSaving(true);
        const { data: authData, error: authError } = await supabase.auth.getUser();
        if (authError) throw authError;
        if (!authData?.user) throw new Error("Please sign in to use Exam Mode.");

        const now = new Date().toISOString();
        const { data: restarted, error: restartError } = await supabase
          .from("problem_exam_attempts")
          .update({
            difficulty: selectedProblem.difficulty,
            status: "in_progress",
            started_at: now,
            extra_seconds: 0,
            updated_at: now,
          })
          .eq("user_id", authData.user.id)
          .eq("problem_id", selectedProblem.id)
          .select("*")
          .single();
        if (restartError) throw restartError;

        setExamAttempt(restarted);
        setExamRemainingSeconds(examBaseSeconds);
        setExamExtraTimePrompt(false);
        setExamExtraMinutes("10");
        examPromptShownRef.current = false;
      } catch (err) {
        setError(err.message || "Could not restart exam attempt.");
      } finally {
        setExamSaving(false);
      }
    }

    setAttemptNumber((number) => number + 1);

    setSolutionOpen(false);
    solutionStartedAtRef.current = null;
    setSolution(null);
    setSolutionLoading(false);
    setSolutionError("");

    try {
      const resetProgress = await resetUserSolutionProgress(problemId);
      setSolutionProgressUserId(resetProgress.user_id);
      setSolutionViewed(Boolean(resetProgress.viewed));
      setSolutionViewsUsed(Number(resetProgress.views_used) || 0);
      setSolutionAttemptsAfterViewed(
        Number(resetProgress.attempts_after_solution) || 0
      );
      setSolutionProgressSolved(Boolean(resetProgress.solved));
      setSolutionExpired(Boolean(resetProgress.expired));
      setSolutionRemainingSeconds(
        Number(resetProgress.remaining_seconds ?? SOLUTION_DURATION)
      );
      solutionBaseSecondsRef.current =
        Number(resetProgress.remaining_seconds ?? SOLUTION_DURATION);
      setSolutionProgressLoaded(true);
    } catch (progressError) {
      setError(
        progressError.message || "Could not reset your saved solution progress."
      );
    }

    setElapsedSeconds(0);
    setIsTimerRunning(false);
    timerStartedAtRef.current = null;
    timerBaseSecondsRef.current = 0;

    setOutput("");
    setError("");
    setExecutionTime(null);
    setSubmission(null);

    // Every new attempt starts at the language placeholder.
    setLanguage("");
    setCode("");
  };

  const handleAddExamTime = async () => {
    const minutes = Number(examExtraMinutes);
    if (!Number.isInteger(minutes) || minutes < 1) {
      setError("Enter a whole number of extra minutes (at least 1).");
      return;
    }
    if (!examAttempt) return;

    try {
      setExamSaving(true);
      const { data: authData, error: authError } = await supabase.auth.getUser();
      if (authError) throw authError;
      if (!authData?.user) throw new Error("Please sign in to use Exam Mode.");

      const newExtraSeconds = Number(examAttempt.extra_seconds || 0) + minutes * 60;
      const { data: updated, error: updateError } = await supabase
        .from("problem_exam_attempts")
        .update({ extra_seconds: newExtraSeconds, updated_at: new Date().toISOString() })
        .eq("user_id", authData.user.id)
        .eq("problem_id", selectedProblem.id)
        .eq("status", "in_progress")
        .select("*")
        .single();
      if (updateError) throw updateError;

      setExamAttempt(updated);
      setExamExtraTimePrompt(false);
      setExamRemainingSeconds((current) => current + minutes * 60);
      examPromptShownRef.current = false;
      setError("");
    } catch (err) {
      setError(err.message || "Could not add extra time.");
    } finally {
      setExamSaving(false);
    }
  };

  const handleEndExamAttempt = async () => {
    if (!examAttempt) return;
    try {
      setExamSaving(true);
      const { data: authData, error: authError } = await supabase.auth.getUser();
      if (authError) throw authError;
      if (!authData?.user) throw new Error("Please sign in to use Exam Mode.");

      const { data: updated, error: updateError } = await supabase
        .from("problem_exam_attempts")
        .update({ status: "unsolved_after_attempt", updated_at: new Date().toISOString() })
        .eq("user_id", authData.user.id)
        .eq("problem_id", selectedProblem.id)
        .eq("status", "in_progress")
        .select("*")
        .single();
      if (updateError) throw updateError;

      setExamAttempt(updated);
      setExamExtraTimePrompt(false);
      setExamRemainingSeconds(0);
      setError("Unsolved after attempt");
    } catch (err) {
      setError(err.message || "Could not end exam attempt.");
    } finally {
      setExamSaving(false);
    }
  };

  const saveExamSolved = async () => {
    if (
      !examMode ||
      !examAttempt ||
      examAttempt.status !== "in_progress" ||
      !selectedProblem
    ) return;
    try {
      const { data: authData, error: authError } = await supabase.auth.getUser();
      if (authError) throw authError;
      if (!authData?.user) throw new Error("Please sign in to use Exam Mode.");

      const { data: updated, error: updateError } = await supabase
        .from("problem_exam_attempts")
        .update({ status: "solved", updated_at: new Date().toISOString() })
        .eq("user_id", authData.user.id)
        .eq("problem_id", selectedProblem.id)
        .eq("status", "in_progress")
        .select("*")
        .single();
      if (updateError) throw updateError;
      setExamAttempt(updated);
      setExamExtraTimePrompt(false);
    } catch (err) {
      setError(err.message || "Could not save solved status.");
    }
  };

  const handleRun = async () => {
    if (isRunning || !selectedProblem) return;
    if (examMode && (!examAttempt || examAttempt.status !== "in_progress" || examRemainingSeconds <= 0 || examExtraTimePrompt)) {
      setError("This exam attempt has ended. Add extra time or start a new attempt.");
      return;
    }

    if (!language) {
      setError("Please choose a programming language first.");
      return;
    }
    if (!code.trim()) {
      setError("Please write your solution before running.");
      return;
    }

    setIsRunning(true);
    setOutput("");
    setError("");
    setExecutionTime(null);
    setSubmission(null);

    try {
      const result = await runCode({
        code,
        language,
        input,
        problemId: selectedProblem.id
      });

      setOutput(result.output || "");
      setError(result.error || result.notice || "");
      recordDashboardActivity({ activityType: "problem_run", problemId: selectedProblem.id, problemTitle: selectedProblem.title, difficulty: selectedProblem.difficulty, successfulRun: Boolean(result.success && !result.error), elapsedSeconds: Math.floor((Date.now() - problemOpenedAtRef.current) / 1000) }).catch((e) => console.error("Dashboard activity:", e));
      setExecutionTime(result.executionTime ?? null);

      if (result.success && !result.output && !result.error) {
        setOutput("Code executed successfully. No output was produced.");
      }
    } catch (err) {
      setError(err.message || "Code execution failed.");
    } finally {
      setIsRunning(false);
    }
  };

  const handleSubmit = async () => {
    if (isRunning || !selectedProblem) return;
    if (examMode && (!examAttempt || examAttempt.status !== "in_progress" || examRemainingSeconds <= 0 || examExtraTimePrompt)) {
      setError("This exam attempt has ended. Add extra time or start a new attempt.");
      return;
    }

    if (!language) {
      setError("Please choose a programming language first.");
      return;
    }
    if (!code.trim()) {
      setError("Please write your solution before submitting.");
      return;
    }

    setIsRunning(true);
    setOutput("");
    setError("");
    setExecutionTime(null);
    setSubmission(null);

    try {
      const result = await submitCode({
        code,
        language,
        problemId: selectedProblem.id
      });

      setSubmission(result);
      if (result.status === "Accepted") {
        recordDashboardActivity({ activityType: "problem_solved", problemId: selectedProblem.id, problemTitle: selectedProblem.title, difficulty: selectedProblem.difficulty, score: result.totalTests ? (Number(result.passedTests || 0) / Number(result.totalTests)) * 100 : 100, accepted: true, successfulRun: true, elapsedSeconds: Math.floor((Date.now() - problemOpenedAtRef.current) / 1000) }).catch((e) => console.error("Dashboard activity:", e));
      }
      setOutput(
        `${result.passedTests} / ${result.totalTests} test cases passed.`
      );
      setExecutionTime(result.executionTime ?? null);

      if (examMode && result.status === "Accepted") {
        await saveExamSolved();
      }
    } catch (err) {
      setError(err.message || "Submission failed.");
    } finally {
      setIsRunning(false);
    }
  };

  const formatTime = (totalSeconds) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return [
      String(hours).padStart(2, "0"),
      String(minutes).padStart(2, "0"),
      String(seconds).padStart(2, "0")
    ].join(":");
  };

  const formatSolutionTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remaining = seconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(
      remaining
    ).padStart(2, "0")}`;
  };

  const handleClearOutput = () => {
    setOutput("");
    setError("");
    setExecutionTime(null);
    setSubmission(null);
  };

  if (!selectedProblem) {
    return (
      <div className="coding-platform problem-not-found">
        <h2>Problem not found</h2>
        <button onClick={() => navigate(examMode ? "/problems?exam=1" : "/problems")}>
          Back to Practice Questions
        </button>
      </div>
    );
  }

  const supportedProblems = [
    "two-sum",
    "reverse-string",
    "valid-palindrome"
  ];
  const submissionSupported =
    supportedProblems.includes(problemId) &&
    Boolean(selectedProblem.testCases?.length);

  const timerButtonStyle = {
    border: "1px solid var(--workspace-border)",
    borderRadius: "5px",
    padding: "4px 8px",
    fontSize: "11px",
    cursor: "pointer",
    color: "#ffffff"
  };

  return (
    <div
      className={`coding-platform coding-workspace ${
        themeName === "light" ? "theme-light" : "theme-dark"
      }`}
    >
      <header className="coding-workspace-header">
        <button
          className="back-button"
          onClick={() => navigate(examMode ? "/problems?exam=1" : "/problems")}
        >
          <span aria-hidden="true">←</span>
          Practice Questions
        </button>

        <div className="workspace-title">
          <span className="workspace-label">CODING PRACTICE</span>
          <h2>{selectedProblem.title}</h2>
        </div>

        <div className="workspace-header-right">
          {examMode ? (
            <div className={`header-timer exam-fixed-timer ${examRemainingSeconds <= 300 ? "exam-timer-warning" : ""}`}>
              <span className="timer-dot" style={{ background: examAttempt?.status === "solved" ? "#22c58b" : examRemainingSeconds <= 300 ? "#dc3545" : "#9ca3af" }} />
              <span>{formatTime(examRemainingSeconds)}</span>
              <span className="exam-timer-label">
                {examLoading ? "Loading exam..." : examAttempt?.status === "solved" ? "Solved" : examAttempt?.status === "unsolved_after_attempt" ? "Unsolved after attempt" : "Exam time"}
              </span>
            </div>
          ) : (
          <div className="header-timer">
            <span
              className="timer-dot"
              style={{
                background: isTimerRunning ? "#22c58b" : "#9ca3af",
                boxShadow: isTimerRunning
                  ? "0 0 7px rgba(34, 197, 139, 0.4)"
                  : "none"
              }}
            />
            <span>{formatTime(elapsedSeconds)}</span>

            {isTimerRunning ? (
              <button
                type="button"
                style={{ ...timerButtonStyle, background: "#dc3545" }}
                onClick={handleStopTimer}
              >
                Stop
              </button>
            ) : (
              <button
                type="button"
                style={{ ...timerButtonStyle, background: "#198754" }}
                onClick={handleStartTimer}
              >
                Start
              </button>
            )}

            <button
              type="button"
              style={{ ...timerButtonStyle, background: "#0d6efd" }}
              onClick={handleResetTimer}
            >
              Reset
            </button>
          </div>
          )}

          <button
            type="button"
            className="start-new-attempt-button"
            onClick={handleStartNewAttempt}
            title="Reset this question as a new attempt"
          >
            Start New Attempt
          </button>
          {examMode && (
            <button
              type="button"
              className="exit-exam-mode-button"
              onClick={() => navigate("/problems")}
              title="Manually turn Exam Mode off"
            >
              Turn Exam Mode Off
            </button>
          )}
        </div>
      </header>

      {examMode && examExtraTimePrompt && examAttempt?.status === "in_progress" && (
        <div className="exam-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="exam-extra-title">
          <div className="exam-extra-modal">
            <h2 id="exam-extra-title">Time is up</h2>
            <p>Do you need extra time?</p>
            <label htmlFor="exam-extra-minutes">How much extra time do you need?</label>
            <div className="exam-extra-input-row">
              <input
                id="exam-extra-minutes"
                type="number"
                min="1"
                step="1"
                value={examExtraMinutes}
                onChange={(event) => setExamExtraMinutes(event.target.value)}
              />
              <span>minutes</span>
            </div>
            <div className="exam-extra-actions">
              <button type="button" className="exam-end-button" disabled={examSaving} onClick={handleEndExamAttempt}>
                No, end attempt
              </button>
              <button
                type="button"
                className="exam-add-time-button"
                disabled={examSaving || !Number.isInteger(Number(examExtraMinutes)) || Number(examExtraMinutes) < 1}
                onClick={handleAddExamTime}
              >
                {examSaving ? "Saving..." : "Yes, add time"}
              </button>
            </div>
          </div>
        </div>
      )}

      <main className="coding-main-layout">
        <section className="problem-description-panel">
          <div className="problem-panel-tabs">
            <span className="active-problem-tab">Description</span>
            <span className="problem-number">
              #{selectedProblem.problemNumber}
            </span>
          </div>

          <div className="problem-description-content">
            <h1>{selectedProblem.title}</h1>

            <div className="problem-meta">
              <span
                className={`difficulty ${selectedProblem.difficulty.toLowerCase()}`}
              >
                {selectedProblem.difficulty}
              </span>
              {selectedProblem.topic && (
                <span className="problem-topic">
                  {selectedProblem.topic}
                </span>
              )}
            </div>

            <section className="description-section">
              <h3>Problem</h3>
              <p>{selectedProblem.description}</p>
            </section>

            {selectedProblem.examples?.length > 0 && (
              <section className="description-section">
                <h3>Examples</h3>
                {selectedProblem.examples.map((example, index) => (
                  <div className="example-card" key={index}>
                    <strong>Example {index + 1}</strong>
                    <div className="example-code">
                      <p>
                        <strong>Input:</strong> {example.input}
                      </p>
                      <p>
                        <strong>Output:</strong> {example.output}
                      </p>
                      {example.explanation && (
                        <p className="example-explanation">
                          <strong>Explanation:</strong>{" "}
                          {example.explanation}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </section>
            )}

            {selectedProblem.constraints?.length > 0 && (
              <section className="description-section">
                <h3>Constraints</h3>
                <ul className="constraints-list">
                  {selectedProblem.constraints.map((item, index) => (
                    <li key={index}>
                      <code>{item}</code>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </section>

        <section className="coding-editor-panel">
          {examMode && examAttempt?.status === "solved" && (
            <div className="exam-solved-banner">Solved</div>
          )}
          {examMode && examAttempt?.status === "unsolved_after_attempt" && (
            <div className="exam-ended-banner">Unsolved after attempt</div>
          )}
          <div className="editor-panel-heading">
            <div className="editor-title-group">
              <span className="editor-title">Code</span>
              <span className="editor-subtitle">Write your solution</span>
            </div>

            <div className="editor-panel-actions">
              <button
                className="run-button"
                onClick={handleRun}
                disabled={isRunning || !language || (examMode && (examLoading || examAttempt?.status !== "in_progress" || examRemainingSeconds <= 0 || examExtraTimePrompt))}
              >
                {isRunning ? "Running..." : "Run"}
              </button>

              <button
                className="submit-button"
                onClick={handleSubmit}
                disabled={isRunning || !language || !submissionSupported || (examMode && (examLoading || examAttempt?.status !== "in_progress" || examRemainingSeconds <= 0 || examExtraTimePrompt))}
              >
                {isRunning ? "Please wait..." : "Submit"}
              </button>

              {!examMode && <button
                className="solution-button"
                style={{
                  backgroundColor: "#1d4ed8",
                  borderColor: "#1e40af",
                  color: "#ffffff",
                }}
                onClick={
                  solutionOpen ? handleCloseSolution : handleOpenSolution
                }
                disabled={
                  !language ||
                  solutionExpired ||
                  solutionRemainingSeconds <= 0
                }
                title={
                  solutionExpired
                    ? "Solution access has expired"
                    : !language
                      ? "Choose a programming language first"
                      : "View solution"
                }
              >
                {solutionExpired
                  ? "Solution Expired"
                  : solutionOpen
                    ? "Hide Solution"
                    : solutionViewed
                      ? "Resume Solution"
                      : "Solution"}
              </button>}
            </div>

            {!submissionSupported && (
              <p className="execution-support-note">
                Automated Submit is not yet configured for this problem.
              </p>
            )}
          </div>

          {!examMode && solutionOpen && !solutionExpired && (
            <section className="solution-panel">
              <div className="solution-panel-header" style={{ display: "flex", alignItems: "center", width: "100%", gap: "12px" }}>
                <div>
                  <h3 style={{ color: "#3b82f6", margin: 0 }}>Solution</h3>
                  <span className="solution-status">
                    {language.toUpperCase()} · One-time access
                  </span>
                </div>

                <span className="solution-countdown" style={{ marginLeft: "auto", color: "#facc15", fontWeight: 700, whiteSpace: "nowrap", textAlign: "right", fontVariantNumeric: "tabular-nums" }}>
                  {formatSolutionTime(solutionRemainingSeconds)}
                </span>

                <button
                  className="solution-close-button"
                  onClick={handleCloseSolution}
                  aria-label="Close solution"
                  style={{ flex: "0 0 auto", width: "30px", height: "30px", display: "inline-flex", alignItems: "center", justifyContent: "center", padding: 0, border: "1px solid #dc2626", borderRadius: "6px", background: "#7f1d1d", color: "#fecaca", fontSize: "21px", lineHeight: 1, cursor: "pointer" }}
                >
                  ×
                </button>
              </div>

              {solutionLoading && <p>Loading solution...</p>}
              {solutionError && <p role="alert">{solutionError}</p>}

              {solution && !solutionLoading && (
                <>
                  {solution.approach && (
                    <div className="solution-details">
                      <h4>Approach</h4>
                      <p>{solution.approach}</p>
                    </div>
                  )}

                  {solution.explanation && (
                    <div className="solution-details">
                      <h4>Explanation</h4>
                      <p>{solution.explanation}</p>
                    </div>
                  )}

                  <h4 className="solution-code-heading" style={{ color: "#3b82f6" }}>
                    {language.toUpperCase()} Code
                  </h4>

                  <pre className="solution-code">
                    <code>{solution.solution_code}</code>
                  </pre>

                  <div className="solution-details">
                    <p>
                      <strong>Time Complexity:</strong>{" "}
                      {solution.time_complexity || "Not specified"}
                    </p>
                    <p>
                      <strong>Space Complexity:</strong>{" "}
                      {solution.space_complexity || "Not specified"}
                    </p>
                  </div>
                </>
              )}
            </section>
          )}

          {!examMode && solutionExpired && (
            <div className="solution-expired-message">
              Your two-minute solution access has expired for this attempt.
              Select <strong>Start New Attempt</strong> to begin again.
            </div>
          )}

          <div className="editor-container">
            <CodeEditor
              key={`${selectedProblem.id}-${language}-${attemptNumber}`}
              initialCode={code}
              language={language}
              onCodeChange={handleCodeChange}
              onLanguageChange={handleLanguageChange}
              onRun={handleRun}
              isRunning={isRunning}
              appTheme={themeName}
            />
          </div>

          <div className="custom-input">
            <div className="custom-input-heading">
              <div>
                <strong>Testcase</strong>
                <span>Enter your own input</span>
              </div>
            </div>

            <textarea
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Enter your custom input..."
              rows={4}
              spellCheck={false}
            />
          </div>

          <div className="coding-output-area">
            <div className="output-heading">
              <span>Test Result</span>
              <button
                className="clear-output-button"
                onClick={handleClearOutput}
              >
                Clear
              </button>
            </div>

            <OutputPanel
              output={output}
              error={error}
              isRunning={isRunning}
              executionTime={executionTime}
              onClear={handleClearOutput}
            />

            {submission && (
              <div
                className={`submission-summary ${
                  submission.status === "Accepted"
                    ? "submission-accepted"
                    : "submission-failed"
                }`}
              >
                <h3>{submission.status}</h3>
                <p>
                  Test cases passed: {submission.passedTests} /{" "}
                  {submission.totalTests}
                </p>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default CodingPlatform;
