import { sb } from "../db/supabase.db.js";

async function saveBudget(newBudget) {
  const { data, error } = await sb.from("budgets").insert(newBudget).select();
  if (error) throw error;

  return data;
}

async function findBudgets(filter) {
  const { data, error } = await sb.from("budgets").select().filter(filter);
  if (error) throw error;
  return data;
}

export const budgetsRepo = { saveBudget, findBudgets };
