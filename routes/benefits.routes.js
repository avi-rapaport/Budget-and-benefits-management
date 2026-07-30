import express from "express";
import { benefitsService } from "../services/benefits.service.js";
import {
  createBenefitSchema,
  updateBenefitSchema,
  validateSchema,
} from "../middleware.js";
import { benefitsRepo } from "../repositories/benefits.repo.js";

export const router = express.Router();

router.post(
  "/:soldierId/benefits",
  validateSchema(createBenefitSchema),
  async (req, res) => {
    const soldierId = Number(req.params.soldierId);
    const benefitData = req.body;

    const { newId, created } = await benefitsService.createBenefitRecord(
      soldierId,
      benefitData,
    );

    res.status(201).json({
      success: true,
      message: `Soldier with id ${soldierId} recieved benefits record id ${newId} successfully`,
      data: created,
    });
  },
);

router.get("/:soldierId/benefits", async (req, res) => {
  const soldierId = Number(req.params.soldierId);

  const benefit = await benefitsService.getBenefitBySoldierId(soldierId);

  res.json({ success: true, data: benefit });
});

router.patch(
  "/:soldierId/benefits",
  validateSchema(updateBenefitSchema),
  async (req, res) => {
    const soldierId = Number(req.params.soldierId);
    const benefitData = req.body;

    const updated = await benefitsService.updateBenefitRecord(
      soldierId,
      benefitData,
    );
    res.json({
      success: true,
      message: `Soldier with id ${soldierId} recieved updated benefits record successfully`,
      data: updated,
    });
  },
);
