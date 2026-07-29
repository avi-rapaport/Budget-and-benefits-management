import express from "express";
import { initBenefitsService } from "../services/benefits.service.js";

export const router = express.Router();

router.post("/:soldierId/benefits", async (req, res) => {
  const soldierId = Number(req.params.soldierId);
  const benefitData = req.body;

  const newId = await initBenefitsService.createBenefitRecord(
    soldierId,
    benefitData,
  );

  res.status(201).json({
    success: true,
    message: `Soldier with id ${soldierId} recieved benefits record id ${newId} successfully`,
  });
});
