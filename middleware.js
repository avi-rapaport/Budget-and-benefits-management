import { record, z } from "zod";

export const createBenefitSchema = z.object({
  unit: z.string(),
  benefitType: z.enum(["giftCard", "diningHall"]),
  details: z.record(z.string(), z.unknown()),
  decisionReason: z.string(),
  budgetApproved: z.boolean(),
});

export const updateBenefitSchema = z.object({
  benefitType: z.enum(["giftCard", "diningHall"]),
  details: z.record(z.string(), z.unknown()),
  decisionReason: z.string(),
  budgetApproved: z.boolean(),
  decisionDate: z.string().optional(),
});

const giftCardDetails = z.object({
  cardProvider: z.string(),
  monthlyValue: z.number().positive(),
  validMerchants: z.array(z.string()),
});

const diningHallDetails = z.object({
  baseId: z.number(),
  kosherLevel: z.string(),
  mealTimes: z.array(z.string()),
});

export function validateSchema(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      const fieldsError = JSON.parse(result.error).map(
        (f) => f.path + ": " + f.message,
      );

      const error = new Error("Validation failed!");
      error.fieldsError = fieldsError;
      error.status = 400;
      return next(error);
    }

    let details;

    if (req.body.benefitType === "giftCard") {
      details = giftCardDetails.safeParse(req.body.details);
    } else {
      details = diningHallDetails.safeParse(req.body.details);
    }

    if (!details.success) {
      const fieldsError = JSON.parse(result.error).map(
        (f) => f.path + ": " + f.message,
      );

      const error = new Error("Validation failed!");
      error.fieldsError = fieldsError;
      error.status = 400;
      return next(error);
    }

    req.body = result.data;
    next();
  };
}

export function errorHandler(err, req, res, next) {
  let status = err.status || 500;
  let message = err.status ? err.message : "Internal server error";
  let jsonResponse = { success: false, message };

  if (err.fieldsError) {
    jsonResponse.fieldsError = err.fieldsError;
  }

  if (err.errno === 1452) {
    return res
      .status(422)
      .json({ success: false, message: "Foreign key of budgetId not exist!" });
  }

  console.error(err.message);
  res.status(status).json(jsonResponse);
}
