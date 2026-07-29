import { transactionsRepo } from "../repositories/transactions.repo.js";

let repo = transactionsRepo;
async function createTransaction(newTransaction) {
  const result = repo.saveTransaction(newTransaction);
  return result;
}

async function getTransactionsOfBudget(budgetId) {
  const result = await repo.findTransactionsOfBudget(budgetId);

  if (result.length === 0) {
    const error = new Error(`Budget with id ${budgetId} not found!`);
    error.status = 404;
    throw error;
  }

  return result;
}

export const transactionsService = {
  createTransaction,
  getTransactionsOfBudget,
};
