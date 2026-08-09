import "dotenv/config";
import test, { beforeEach, describe, mock } from "node:test";
import assert from "node:assert/strict";
import { budgetsRepo } from "../repositories/budgets.repo.js";
import { budgetsService } from "../services/budgets.service.js";

describe("Budgets testing", () => {
  beforeEach(() => {
    mock.restoreAll();
  });

  describe("create budget test", () => {
    test("should create new budget and return the object", async () => {
      mock.method(budgetsRepo, "findBudgets", () => []);
      mock.method(budgetsRepo, "saveBudget", (data) => data);

      const result = await budgetsService.createBudget({
        unit: "8100",
        benefitType: "diningHall",
        month: "october",
        allocatedAmount: 10000,
      });

      assert.strictEqual(result.unit, "8100");
      assert.strictEqual(result.month, "october");
      assert.strictEqual(budgetsRepo.saveBudget.mock.calls.length, 1);
    });

    test("should throw 409 error when unit already have budget to this month", async () => {
      mock.method(budgetsRepo, "findBudgets", async () => [{}]);
      mock.method(budgetsRepo, "saveBudget", mock.fn());

      await assert.rejects(
        async () => {
          await budgetsService.createBudget({
            unit: "8100",
            benefitType: "diningHall",
            month: "october",
          });
        },
        { status: 409 },
      );
      assert.strictEqual(budgetsRepo.saveBudget.mock.calls.length, 0);
    });
  });
});
