import assert from "node:assert/strict";
import test, { describe, mock } from "node:test";
import {
  validateSchema,
  budgetSchema,
  createBenefitSchema,
} from "../middleware.js";

describe("Checking budget shema", () => {
  test("should pass the test", () => {
    const middleware = validateSchema(budgetSchema);

    const req = {
      body: {
        unit: "8200",
        benefitType: "giftCard",
        month: "2026-08",
        allocatedAmount: 500,
      },
    };
    const res = {};
    const next = mock.fn();

    middleware(req, res, next);

    assert.strictEqual(next.mock.calls[0].arguments[0], undefined);
    assert.deepStrictEqual(req.body, {
      unit: "8200",
      benefitType: "giftCard",
      month: "2026-08",
      allocatedAmount: 500,
    });
  });

  test("should fail validation and throw 400 status", () => {
    const middlware = validateSchema(budgetSchema);

    const req = {
      body: {
        unit: "8200",
        allocatedAmount: 500,
      },
    };
    const res = {};
    const next = mock.fn();
    middlware(req, res, next);
    const error = next.mock.calls[0].arguments[0];
    assert.strictEqual(error.status, 400);
    assert.strictEqual(error.message, "Validation failed!");
  });
});

describe("checking benefit schema", () => {
  describe("create benefit", () => {
    test("should pass the test and call next", () => {
      const middleware = validateSchema(createBenefitSchema);

      const req = {
        body: {
          unit: "8200",
          benefitType: "giftCard",
          decisionReason: "חייל מצטיין יחידתי",
          budgetApproved: true,
          details: {
            cardProvider: "Tav-Zahav",
            monthlyValue: 300,
            validMerchants: ["Shufersal", "Fox", "Castro"],
          },
        },
      };

      const res = {};
      const next = mock.fn();

      middleware(req, res, next);

      assert.strictEqual(next.mock.calls[0].arguments[0], undefined);
      assert.deepStrictEqual(req.body, {
        unit: "8200",
        benefitType: "giftCard",
        decisionReason: "חייל מצטיין יחידתי",
        budgetApproved: true,
        details: {
          cardProvider: "Tav-Zahav",
          monthlyValue: 300,
          validMerchants: ["Shufersal", "Fox", "Castro"],
        },
      });
    });

    test("should fail validation and throw status 400", () => {
      const middleware = validateSchema(createBenefitSchema);

      const req = {
        body: {
          unit: "8200",
          details: {
            cardProvider: "Tav-Zahav",
            monthlyValue: 300,
            validMerchants: ["Shufersal", "Fox", "Castro"],
          },
        },
      };

      const res = {};
      const next = mock.fn();

      middleware(req, res, next);

      const error = next.mock.calls[0].arguments[0];
      assert.strictEqual(error.status, 400);
      assert.strictEqual(error.message, "Validation failed!");
    });
  });
});
