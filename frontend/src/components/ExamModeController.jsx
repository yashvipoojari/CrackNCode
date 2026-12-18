import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import {
  useExamMode,
  EXAM_MINUTES,
} from "../hooks/useExamMode";

import "../styles/examMode.css";

function formatTime(totalSeconds) {
  const safeSeconds = Math.max(0, totalSeconds);

  const hours = Math.floor(safeSeconds / 3600);
  const minutes = Math.floor((safeSeconds % 3600) / 60);
  const seconds = safeSeconds % 60;

  return [
    String(hours).padStart(2, "0"),
    String(minutes).padStart(2, "0"),
    String(seconds).padStart(2, "0"),
  ].join(":");
}

function ExamModeController({
  problemId,
  difficulty,
  accepted,
  onStateChange,
}) {
  const {
    startOrGetAttempt,
    addExtraTime,
    finishAttempt,
  } = useExamMode();

  const [attempt, setAttempt] = useState(null);
  const [loading, setLoading] = useState(true);
  const [remainingSeconds, setRemainingSeconds] = useState(0);

  const [extraTimePromptOpen, setExtraTimePromptOpen] =
    useState(false);

  const [extraMinutes, setExtraMinutes] = useState("10");
  const [saving, setSaving] = useState(false);

  const onStateChangeRef = useRef(onStateChange);

  useEffect(() => {
    onStateChangeRef.current = onStateChange;
  }, [onStateChange]);

  const baseMinutes =
    EXAM_MINUTES[
      String(difficulty || "Easy").toLowerCase() === "hard"
        ? "Hard"
        : String(difficulty || "Easy").toLowerCase() === "medium"
          ? "Medium"
          : "Easy"
    ] || 30;

  const totalAllowedSeconds =
    baseMinutes * 60 +
    Number(attempt?.extra_seconds || 0);

  const status = attempt?.status || "loading";

  const solved = status === "solved";

  const ended =
    status === "unsolved_after_attempt";

  const locked =
    loading ||
    !attempt ||
    solved ||
    ended ||
    extraTimePromptOpen ||
    remainingSeconds <= 0;

  // Load or resume this user's Supabase attempt.
  useEffect(() => {
    let cancelled = false;

    async function loadAttempt() {
      setLoading(true);

      try {
        const savedAttempt = await startOrGetAttempt(
          problemId,
          difficulty
        );

        if (cancelled) return;

        setAttempt(savedAttempt);
      } catch (error) {
        if (!cancelled) {
          alert(
            error.message ||
              "Could not load your Exam Mode attempt."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadAttempt();

    return () => {
      cancelled = true;
    };
  }, [
    problemId,
    difficulty,
    startOrGetAttempt,
  ]);

  // Fixed countdown based on the saved start time.
  // Refreshing the page does not reset the timer.
  useEffect(() => {
    if (
      !attempt ||
      attempt.status !== "in_progress"
    ) {
      return undefined;
    }

    const startedAt = new Date(
      attempt.started_at
    ).getTime();

    const updateTimer = () => {
      const elapsedSeconds = Math.floor(
        (Date.now() - startedAt) / 1000
      );

      const remaining = Math.max(
        0,
        totalAllowedSeconds - elapsedSeconds
      );

      setRemainingSeconds(remaining);

      if (remaining <= 0) {
        setExtraTimePromptOpen(true);
      }
    };

    updateTimer();

    const timerId = window.setInterval(
      updateTimer,
      1000
    );

    return () => {
      window.clearInterval(timerId);
    };
  }, [attempt, totalAllowedSeconds]);

  // When the parent's Submit result is Accepted, save solved.
  useEffect(() => {
    if (
      !accepted ||
      !attempt ||
      attempt.status !== "in_progress"
    ) {
      return;
    }

    let cancelled = false;

    async function saveSolved() {
      try {
        const updated = await finishAttempt(
          problemId,
          "solved"
        );

        if (!cancelled) {
          setAttempt(updated);
          setExtraTimePromptOpen(false);
        }
      } catch (error) {
        if (!cancelled) {
          alert(
            error.message ||
              "Could not save the solved status."
          );
        }
      }
    }

    saveSolved();

    return () => {
      cancelled = true;
    };
  }, [
    accepted,
    attempt,
    problemId,
    finishAttempt,
  ]);

  // Inform CodingPlatform whether Run and Submit should be locked.
  useEffect(() => {
    onStateChangeRef.current?.({
      locked,
      status,
      remainingSeconds,
    });
  }, [locked, status, remainingSeconds]);

  const handleAddExtraTime = useCallback(async () => {
    const minutes = Number(extraMinutes);

    if (
      !Number.isInteger(minutes) ||
      minutes < 1
    ) {
      alert(
        "Enter a whole number of extra minutes (at least 1)."
      );
      return;
    }

    setSaving(true);

    try {
      const updated = await addExtraTime(
        problemId,
        minutes * 60
      );

      setAttempt(updated);
      setExtraTimePromptOpen(false);

      setRemainingSeconds(
        (current) => current + minutes * 60
      );
    } catch (error) {
      alert(
        error.message ||
          "Could not add extra time."
      );
    } finally {
      setSaving(false);
    }
  }, [
    extraMinutes,
    problemId,
    addExtraTime,
  ]);

  const handleEndAttempt = useCallback(async () => {
    setSaving(true);

    try {
      const updated = await finishAttempt(
        problemId,
        "unsolved_after_attempt"
      );

      setAttempt(updated);
      setExtraTimePromptOpen(false);
    } catch (error) {
      alert(
        error.message ||
          "Could not end this exam attempt."
      );
    } finally {
      setSaving(false);
    }
  }, [problemId, finishAttempt]);

  return (
    <>
      <div
        className={`exam-countdown ${
          remainingSeconds <= 300 ? "warning" : ""
        }`}
        aria-live="polite"
      >
        <span>Time left</span>

        <strong>
          {formatTime(remainingSeconds)}
        </strong>

        {loading && <em>Loading...</em>}

        {solved && <em>Solved</em>}

        {ended && (
          <em>Unsolved after attempt</em>
        )}
      </div>

      {extraTimePromptOpen &&
        !solved &&
        !ended && (
          <div
            className="exam-modal-backdrop"
            role="dialog"
            aria-modal="true"
          >
            <div className="exam-extra-modal">
              <h2>Time is up</h2>

              <p>Do you need extra time?</p>

              <label htmlFor="exam-extra-minutes">
                How much extra time is required?
              </label>

              <div className="exam-extra-input-row">
                <input
                  id="exam-extra-minutes"
                  type="number"
                  min="1"
                  step="1"
                  value={extraMinutes}
                  onChange={(event) =>
                    setExtraMinutes(event.target.value)
                  }
                />

                <span>minutes</span>
              </div>

              <div className="exam-extra-actions">
                <button
                  type="button"
                  className="exam-end-button"
                  disabled={saving}
                  onClick={handleEndAttempt}
                >
                  No, end attempt
                </button>

                <button
                  type="button"
                  className="exam-add-time-button"
                  disabled={
                    saving ||
                    !Number.isInteger(
                      Number(extraMinutes)
                    ) ||
                    Number(extraMinutes) < 1
                  }
                  onClick={handleAddExtraTime}
                >
                  {saving
                    ? "Saving..."
                    : "Yes, add time"}
                </button>
              </div>
            </div>
          </div>
        )}
    </>
  );
}

export default ExamModeController;