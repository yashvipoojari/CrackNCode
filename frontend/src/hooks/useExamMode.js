import { useCallback } from "react";
import { supabase } from "../supabase";

export const EXAM_MINUTES = {
  Easy: 30,
  Medium: 60,
  Hard: 90,
};

function normalizeDifficulty(difficulty) {
  const value = String(difficulty || "Easy").toLowerCase();

  if (value === "medium") return "Medium";
  if (value === "hard") return "Hard";

  return "Easy";
}

async function requireUser() {
  const { data, error } = await supabase.auth.getUser();

  if (error) throw error;

  if (!data?.user) {
    throw new Error("Please sign in to use Exam Mode.");
  }

  return data.user;
}

export function useExamMode() {
  const startOrGetAttempt = useCallback(
    async (problemId, difficulty) => {
      const user = await requireUser();

      const { data: existing, error: readError } = await supabase
        .from("problem_exam_attempts")
        .select("*")
        .eq("user_id", user.id)
        .eq("problem_id", problemId)
        .maybeSingle();

      if (readError) throw readError;

      // Resume this user's existing attempt.
      if (existing) {
        return existing;
      }

      const { data: created, error: insertError } = await supabase
        .from("problem_exam_attempts")
        .insert({
          user_id: user.id,
          problem_id: problemId,
          difficulty: normalizeDifficulty(difficulty),
          status: "in_progress",
          extra_seconds: 0,
        })
        .select("*")
        .single();

      if (!insertError) {
        return created;
      }

      // If another tab created it at the same time, read that attempt.
      const { data: raced, error: retryError } = await supabase
        .from("problem_exam_attempts")
        .select("*")
        .eq("user_id", user.id)
        .eq("problem_id", problemId)
        .maybeSingle();

      if (retryError) throw retryError;

      if (raced) {
        return raced;
      }

      throw insertError;
    },
    []
  );

  const addExtraTime = useCallback(
    async (problemId, seconds) => {
      const user = await requireUser();
      const addSeconds = Math.floor(Number(seconds));

      if (
        !Number.isFinite(addSeconds) ||
        addSeconds < 60
      ) {
        throw new Error(
          "Extra time must be at least 1 minute."
        );
      }

      const { data: attempt, error: readError } = await supabase
        .from("problem_exam_attempts")
        .select("extra_seconds,status")
        .eq("user_id", user.id)
        .eq("problem_id", problemId)
        .single();

      if (readError) throw readError;

      if (attempt.status !== "in_progress") {
        throw new Error(
          "This exam attempt has already ended."
        );
      }

      const { data, error } = await supabase
        .from("problem_exam_attempts")
        .update({
          extra_seconds:
            Number(attempt.extra_seconds || 0) + addSeconds,
          updated_at: new Date().toISOString(),
        })
        .eq("user_id", user.id)
        .eq("problem_id", problemId)
        .eq("status", "in_progress")
        .select("*")
        .single();

      if (error) throw error;

      return data;
    },
    []
  );

  const finishAttempt = useCallback(
    async (problemId, status) => {
      const user = await requireUser();

      if (
        !["solved", "unsolved_after_attempt"].includes(status)
      ) {
        throw new Error("Invalid exam attempt status.");
      }

      const { data, error } = await supabase
        .from("problem_exam_attempts")
        .update({
          status,
          updated_at: new Date().toISOString(),
        })
        .eq("user_id", user.id)
        .eq("problem_id", problemId)
        .eq("status", "in_progress")
        .select("*")
        .single();

      if (error) throw error;

      return data;
    },
    []
  );

  return {
    startOrGetAttempt,
    addExtraTime,
    finishAttempt,
  };
}