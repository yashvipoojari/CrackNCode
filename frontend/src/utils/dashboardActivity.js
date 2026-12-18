
import { supabase } from "../supabase";

/**
 * Records an activity for the currently authenticated user.
 *
 * Supported activity types include:
 * - problem_opened
 * - solution_viewed
 * - problem_attempted
 * - problem_solved
 * - interview_completed
 *
 * Every record is linked to the signed-in user's Supabase ID.
 */
export async function recordDashboardActivity({
  activityType,
  problemId = null,
  problemTitle = null,
  difficulty = null,
  interviewType = null,
  score = null,
  communicationScore = null,
  confidenceScore = null,
  speechClarityScore = null,
  solutionViewed = false,
  elapsedSeconds = null,
  successfulRun = false,
  accepted = false,
  metadata = {},
}) {
  if (!activityType) {
    throw new Error("Activity type is required.");
  }

  // Identify the currently signed-in user.
  const { data: auth, error: authError } =
    await supabase.auth.getUser();

  if (authError) {
    throw authError;
  }

  if (!auth?.user) {
    throw new Error("Sign in to save your dashboard activity.");
  }

  // Insert the activity with the authenticated user's ID.
  const { error } = await supabase
    .from("dashboard_activity")
    .insert({
      user_id: auth.user.id,

      activity_type: activityType,

      problem_id:
        problemId == null ? null : String(problemId),

      problem_title: problemTitle,
      difficulty,
      interview_type: interviewType,

      score:
        score == null ? null : Number(score),

      communication_score:
        communicationScore == null
          ? null
          : Number(communicationScore),

      confidence_score:
        confidenceScore == null
          ? null
          : Number(confidenceScore),

      speech_clarity_score:
        speechClarityScore == null
          ? null
          : Number(speechClarityScore),

      solution_viewed: Boolean(solutionViewed),

      elapsed_seconds:
        elapsedSeconds == null
          ? null
          : Number(elapsedSeconds),

      successful_run: Boolean(successfulRun),
      accepted: Boolean(accepted),

      metadata,
    });

  if (error) {
    console.error("Dashboard activity save failed:", error);
    throw error;
  }
}

/**
 * Fetches activity belonging only to the current user.
 */
export async function getDashboardActivity({
  limit = 500,
} = {}) {
  const { data: auth, error: authError } =
    await supabase.auth.getUser();

  if (authError) {
    throw authError;
  }

  if (!auth?.user) {
    throw new Error("Sign in to view your dashboard activity.");
  }

  const { data, error } = await supabase
    .from("dashboard_activity")
    .select("*")
    .eq("user_id", auth.user.id)
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) {
    console.error("Dashboard activity fetch failed:", error);
    throw error;
  }

  return data || [];
}
