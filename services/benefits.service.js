import { benefitsRepo } from "../repositories/benefits.repo.js";

export function benefitsService(repo = benefitsRepo) {
  async function createBenefitRecord(soldierId, benefitData) {
    const exists = await repo.findBenefitBYsoldierId(soldierId);
    if (exists) {
      const error = new Error(
        `Soldier id ${soldierId} already have benefit record`,
      );
      error.status = 409;
      throw error;
    }

    const { unit, benefitType, details, decisionReason, budgetApproved } =
      benefitData;

    const benefitRecord = {
      soldierId,
      unit,
      currentBenefitType: benefitType,
      history: [
        {
          startDate: new Date(),
          endDate: null,
          decisionReason,
          budgetApproved,
          benefitType,
          details,
        },
      ],
    };

    const newId = await repo.saveBenefit(benefitRecord);
    return newId;
  }

  async function getBenefitBYsoldierId(soldierId) {
    const benefit = await repo.findBenefitBYsoldierId(soldierId);
    if (!benefit) {
      const error = new Error(
        `Benefit record of soldier ID ${soldierId} not found!`,
      );
      error.status = 404;
      throw error;
    }

    return benefit;
  }

  async function updateBenefitRecord(soldierId, benefitData) {
    const benefit = await getBenefitBYsoldierId(soldierId);

    const {
      benefitType,
      details,
      decisionReason,
      budgetApproved,
      decisionDate,
    } = benefitData;

    const updatedRecord = { ...benefit };

    updatedRecord.currentBenefitType = benefitType;
    if (!decisionDate) decisionDate = new Date();
    updatedRecord.history[history.length - 1].endDate = decisionDate;

    updatedRecord.history.push({
      startDate: decisionDate,
      endDate: null,
      decisionReason,
      budgetApproved,
      benefitType,
      details,
    });
    await repo.updateBenefit(soldierId, updatedRecord);
  }
}
