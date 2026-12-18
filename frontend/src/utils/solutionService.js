import { supabase } from "../supabase";
export async function getProblemSolution(problemId, language) {
  if (!problemId || !language) {
    throw new Error("Problem and language are required.");
  }
  const { data, error } = await supabase
    .from("problem_solutions")
    .select(
      "problem_id, language, solution_code, approach, explanation, time_complexity, space_complexity"
    )
    .eq("problem_id", problemId)
    .eq("language", language)
    .single();

  if (error) {
    if (error.code === "PGRST116") {
      throw new Error(`Solution is not available for ${language} yet.`);
    }
    throw new Error(error.message);
  }

  if (!data?.solution_code) {
    throw new Error(`No solution code has been added for ${language} yet.`);
  }
  return data;
}

