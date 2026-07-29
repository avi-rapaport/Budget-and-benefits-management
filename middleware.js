import { z } from "zod";

export const benefitSchema = z.object({
  unit: z.string(),
  benefitType: z.enum(["giftCard", "diningHall"]),
  details: z.object(),
  decisionReason: z.string(),
  budgetApproved: z.boolean(),
});
