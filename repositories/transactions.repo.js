import { sb } from "../db/supabase.db.js";

async function saveTransaction(newTransaction) {
  const { data, error } = await sb
    .from("transactions")
    .insert(newTransaction)
    .select();
  if (error) throw error;

  return data;
}

async function findTransactionsOfBudget(budgetId) {
  const { data, error } = await sb
    .from("transactions")
    .select()
    .filter("budgetId", budgetId);

  if (error) throw error;

  return data;
}

export const transactionsRepo = { saveTransaction, findTransactionsOfBudget };
