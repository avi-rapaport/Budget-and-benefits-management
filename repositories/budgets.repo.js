import { sb } from "../db/supabase.db.js";

async function saveBudget(newBudget) {
  const { data, error } = await sb.from("budgets").insert(newBudget).select();
  if (error) throw error;

  return data;
}

async function findBudgets(filter) {
  let query = sb.from("budgets").select();

  if (filter && Object.keys(filter).length > 0) {
    query = query.match(filter);
  }
  const { data, error } = await query;
  if (error) throw error;
  return data;
}

export const budgetsRepo = { saveBudget, findBudgets };
