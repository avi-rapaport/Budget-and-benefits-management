import { benefitsRepo } from "../repositories/benefits.repo.js";

export function initBenefitsService(repo) {
  async function createBenefitRecord(soldierId, benefitData) {
    if (soldierId === "isNan") {
      const error = new Error("Invalid or missing ID");
      error.status = 400;
      throw error;
    }

    const exists = await repo.findBenefitBySoldierId(soldierId);
    if (exists) {
      const error = new Error(
        `Soldier id ${soldierId} already have benefit record`,
      );
      error.status = 409;
      throw error;
    }

    const { unit, benefitType, details, decisionReason, budgetApproved } =
      benefitData;

    const startDate = benefitData.startDate || new Date();

    const benefitRecord = {
      soldierId,
      unit,
      currentBenefitType: benefitType,
      history: [
        {
          startDate,
          endDate: null,
          decisionReason,
          budgetApproved,
          benefitType,
          details,
        },
      ],
    };

    const newId = await repo.saveBenefit(benefitRecord);
    return { newId, benefitRecord };
  }

  async function getBenefitBySoldierId(soldierId) {
    if (soldierId === "isNan") {
      const error = new Error("Invalid or missing ID");
      error.status = 400;
      throw error;
    }

    const benefit = await repo.findBenefitBySoldierId(soldierId);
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
    if (soldierId === "isNan") {
      const error = new Error("Invalid or missing ID");
      error.status = 400;
      throw error;
    }

    const benefit = await getBenefitBySoldierId(soldierId);

    const { benefitType, details, decisionReason, budgetApproved } =
      benefitData;

    const updatedRecord = { ...benefit };

    updatedRecord.currentBenefitType = benefitType;
    const decisionDate = benefitData.decisionDate || new Date();
    updatedRecord.history[updatedRecord.history.length - 1].endDate =
      decisionDate;

    updatedRecord.history.push({
      startDate: decisionDate,
      endDate: null,
      decisionReason,
      budgetApproved,
      benefitType,
      details,
    });
    await repo.updateBenefit(soldierId, updatedRecord);
    return updatedRecord;
  }
  return {
    createBenefitRecord,
    getBenefitBySoldierId,
    updateBenefitRecord,
  };
}
export const benefitsService = initBenefitsService(benefitsRepo);
