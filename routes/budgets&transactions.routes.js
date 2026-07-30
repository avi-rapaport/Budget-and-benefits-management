import express from "express";
import { budgetsService } from "../services/budgets.service.js";
import { transactionsService } from "../services/transactions.service.js";
import {
  budgetSchema,
  transactionSchema,
  validateSchema,
} from "../middleware.js";

export const router = express.Router();

router.post("/", validateSchema(budgetSchema), async (req, res) => {
  const newBudget = req.body;

  const result = await budgetsService.createBudget(newBudget);
  res.status(201).json({
    success: true,
    message: "New budget created successfully",
    data: result,
  });
});

router.post(
  "/:id/spend",
  validateSchema(transactionSchema),
  async (req, res) => {
    const budgetId = Number(req.params.id);
    const transactionData = req.body;
    const newTransaction = { budgetId, ...transactionData };

    const { result, updatedRemining } =
      await transactionsService.createTransaction(newTransaction);

    res.status(201).json({
      success: true,
      message: `Transactions completed successfully | Remining amount in budget: ${updatedRemining}`,
      data: result,
    });
  },
);

router.get("/", async (req, res) => {
  const query = req.query;
  const result = await budgetsService.getBudgets(query);

  res.json({ success: true, data: result });
});

router.get("/:id/transactions", async (req, res) => {
  const budgetId = Number(req.params.id);

  const result = await transactionsService.getTransactionsOfBudget(budgetId);
  res.json({ success: true, data: result });
});
