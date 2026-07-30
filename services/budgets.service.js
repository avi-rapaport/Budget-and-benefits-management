import { budgetsRepo } from "../repositories/budgets.repo.js";
import { transactionsRepo } from "../repositories/transactions.repo.js";

export function initBudgetsService(repo) {
  async function createBudget(newBudget) {
    const { unit, month, benefitType } = newBudget;

    const exists = await repo.findBudgets({ unit, month, benefitType });
    if (exists && exists.length > 0) {
      const error = new Error(
        "Unit already have this type of benefit to this month!",
      );
      error.status = 400;
      throw error;
    }

    const result = await repo.saveBudget(newBudget);
    return result;
  }

  async function getBudgets(query) {
    const filter = {};
    const { unit, month, benefitType } = query;

    if (unit) filter.unit = unit;
    if (month) filter.month = month;
    if (benefitType) filter.benefitType = benefitType;

    const budgets = await repo.findBudgets(filter);

    if (budgets && budgets.length > 0) {
      for (const budget of budgets) {
        const allTransactions = await transactionsRepo.findTransactionsOfBudget(
          budget.id,
        );
        if (allTransactions) {
          const spentAmount = allTransactions.reduce(
            (acc, current) => acc + current.amount,
            0,
          );
          const remainingAmount = budget.allocatedAmount - spentAmount;
          budget.spentAmount = spentAmount;
          budget.remainingAmount = remainingAmount;
        } else {
          budget.spentAmount = 0;
          budget.remainingAmount = budget.allocatedAmount;
        }
      }
    }

    return budgets;
  }

  return { createBudget, getBudgets };
}

export const budgetsService = initBudgetsService(budgetsRepo);
