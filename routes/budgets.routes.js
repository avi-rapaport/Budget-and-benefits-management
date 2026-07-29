import express from "express";
import { budgetsService } from "../services/budgets.service.js";

export const router = express.Router();

router.post("/", async (req, res) => {
  const newBudget = req.body;

  const result = await budgetsService.createBudget(newBudget);
  res.status(201).json({
    success: true,
    message: `New budget created successfully: ${result}`,
  });
});
