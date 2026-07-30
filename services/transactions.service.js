import { transactionsRepo } from "../repositories/transactions.repo.js";
import { budgetsService } from "./budgets.service.js";

function initTransactionsService(repo) {
  async function createTransaction(newTransaction) {
    const { amount, budgetId } = newTransaction;
    const budgets = await budgetsService.getBudgets();
    const reminingAmountInBudget = budgets.find(
      (b) => b.id === budgetId,
    ).reminingAmount;

    if (amount > reminingAmountInBudget) {
      const error = new Error(
        "The budget amount is not sufficient for this transaction!",
      );
      error.status = 400;
      throw error;
    }

    const result = await repo.saveTransaction(newTransaction);
    const updatedRemining = reminingAmountInBudget - amount;
    return { result, updatedRemining };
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

  return {
    createTransaction,
    getTransactionsOfBudget,
  };
}
export const transactionsService = initTransactionsService(transactionsRepo);
