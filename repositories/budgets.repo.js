import { sb } from "../db/supabase.db.js";

async function saveBudget(newBudget) {
  const { data, error } = await sb.from("budgets").insert(newBudget).select();
  if (error) throw error;

  return data[0];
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

async function findBudgetById(id) {
  const { data, error } = await sb.from("budgets").select().eq("id", id);

  if (error) throw error;
  return data[0];
}

export const budgetsRepo = { saveBudget, findBudgets, findBudgetById };
