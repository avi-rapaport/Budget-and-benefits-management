import test, { beforeEach, describe, mock } from "node:test";
import assert from "node:assert/strict";
import { benefitsService } from "../services/benefits.service.js";
import { benefitsRepo } from "../repositories/benefits.repo.js";
import "dotenv/config";

describe("Benefits testing", () => {
  beforeEach(() => {
    mock.restoreAll();
  });

  describe("create benefit test", () => {
    test("should create new benefit and  return newId", async () => {
      mock.method(benefitsRepo, "findBenefitBySoldierId", async () => null);
      mock.method(benefitsRepo, "saveBenefit", async (data) => {
        return 1;
      });

      const payload = {
        unit: "8200",
        benefitType: "giftCard",
        details: "Voucher",
        decisionReason: "Excellence",
        budgetApproved: true,
      };

      const result = await benefitsService.createBenefitRecord(123, payload);

      assert.strictEqual(result.newId, 1);
      assert.strictEqual(result.benefitRecord.unit, "8200");
      assert.strictEqual(benefitsRepo.saveBenefit.mock.calls.length, 1);
    });

    test("should throw 409 error when benefit record already exists", async () => {
      mock.method(benefitsRepo, "findBenefitBySoldierId", async () => true);
      mock.method(benefitsRepo, "saveBenefit", mock.fn());

      await assert.rejects(
        async () => {
          await benefitsService.createBenefitRecord(101, {
            benefitType: "giftCard",
          });
        },
        { status: 409 },
      );
      assert.strictEqual(benefitsRepo.saveBenefit.mock.calls.length, 0);
    });
  });
});
