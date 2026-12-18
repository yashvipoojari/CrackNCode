import { supabase } from "../supabase";

const DEFAULT_SOLUTION_SECONDS = 120;

async function getCurrentUserId() {
  const { data, error } = await supabase.auth.getUser();

  if (error) throw error;

  const userId = data?.user?.id;

  if (!userId) {
    throw new Error(
      "Please sign in to save your solution progress."
    );
  }

  return userId;
}

export async function loadUserSolutionProgress(problemId) {
  const userId = await getCurrentUserId();

  const { data, error } = await supabase
    .from("user_solution_progress")
    .select("*")
    .eq("user_id", userId)
    .eq("problem_id", String(problemId))
    .maybeSingle();

  if (error) throw error;

  return (
    data || {
      user_id: userId,
      problem_id: String(problemId),
      viewed: false,
      views_used: 0,
      remaining_seconds: DEFAULT_SOLUTION_SECONDS,
      expired: false,
      attempts_after_solution: 0,
      solved: false,
    }
  );
}

export async function saveUserSolutionProgress(
  problemId,
  progress
) {
  const userId = await getCurrentUserId();

  const payload = {
    user_id: userId,
    problem_id: String(problemId),
    viewed: Boolean(progress.viewed),

    views_used: Math.max(
      0,
      Number(progress.views_used) || 0
    ),

    remaining_seconds: Math.max(
      0,
      Math.min(
        DEFAULT_SOLUTION_SECONDS,
        Number(
          progress.remaining_seconds ??
          DEFAULT_SOLUTION_SECONDS
        )
      )
    ),

    expired: Boolean(progress.expired),

    attempts_after_solution: Math.max(
      0,
      Number(progress.attempts_after_solution) || 0
    ),

    solved: Boolean(progress.solved),
    updated_at: new Date().toISOString(),
  };

  const { data, error } = await supabase
    .from("user_solution_progress")
    .upsert(payload, {
      onConflict: "user_id,problem_id",
    })
    .select("*")
    .single();

  if (error) throw error;

  return data;
}

export async function resetUserSolutionProgress(
  problemId
) {
  return saveUserSolutionProgress(problemId, {
    viewed: false,
    views_used: 0,
    remaining_seconds: DEFAULT_SOLUTION_SECONDS,
    expired: false,
    attempts_after_solution: 0,
    solved: false,
  });
}