import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The billing mode for the event data store. */
export const BillingModeVariantFrcsmb = {
  ExtendableRetentionPricing: "EXTENDABLE_RETENTION_PRICING",
  FixedRetentionPricing: "FIXED_RETENTION_PRICING",
} as const;
export type BillingModeVariantFrcsmb =
  | (typeof BillingModeVariantFrcsmb)[keyof typeof BillingModeVariantFrcsmb]
  | (string & {});

export const billingModeVariantFrcsmbSchema: EnumSchema<BillingModeVariantFrcsmb> =
  s.enumOf<BillingModeVariantFrcsmb>(BillingModeVariantFrcsmb);
