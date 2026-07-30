import { transactionsRepo } from "../repositories/transactions.repo.js";
import { budgetsRepo } from "../repositories/budgets.repo.js";
import { budgetsService } from "./budgets.service.js";

export function initTransactionsService(repo) {
  async function createTransaction(newTransaction) {
    const { amount, budgetId } = newTransaction;
    const budgetToSpentFrom = await budgetsRepo.findBudgetById(budgetId);

    if (!budgetToSpentFrom) {
      const error = new Error(`Foreign key of budgetId ${budgetId} not exist!`);
      error.status = 422;
      throw error;
    }

    if (amount > budgetToSpentFrom.remainingAmount) {
      const error = new Error(
        `The budget amount is not sufficient for this transaction! | RemainingAmount ${budgetToSpentFrom.remainingAmount}`,
      );
      error.status = 400;
      throw error;
    }

    const result = await repo.saveTransaction(newTransaction);
    const updatedRemining = budgetToSpentFrom.remainingAmount - amount;
    return { result, updatedRemining };
  }

  async function getTransactionsOfBudget(budgetId) {
    const budget = await budgetsRepo.findBudgetById(budgetId);
    if (!budget) {
      const error = new Error(`Budget with id ${budgetId} not found`);
      error.status = 404;
      throw error;
    }

    const result = await repo.findTransactionsOfBudget(budgetId);
    return result;
  }

  return {
    createTransaction,
    getTransactionsOfBudget,
  };
}
export const transactionsService = initTransactionsService(transactionsRepo);
