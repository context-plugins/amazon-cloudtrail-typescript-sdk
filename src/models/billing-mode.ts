import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The billing mode for the event data store determines the cost for ingesting events and the
 * default and maximum retention period for the event data store. The following are the possible
 * values: EXTENDABLE_RETENTION_PRICING - This billing mode is generally recommended if you want a
 * flexible retention period of up to 3653 days (about 10 years). The default retention period for
 * this billing mode is 366 days. FIXED_RETENTION_PRICING - This billing mode is recommended if you
 * expect to ingest more than 25 TB of event data per month and need a retention period of up to
 * 2557 days (about 7 years). The d
 */
export const BillingMode = {
  ExtendableRetentionPricing: "EXTENDABLE_RETENTION_PRICING",
  FixedRetentionPricing: "FIXED_RETENTION_PRICING",
} as const;
export type BillingMode = (typeof BillingMode)[keyof typeof BillingMode] | (string & {});

export const billingModeSchema: EnumSchema<BillingMode> = s.enumOf<BillingMode>(BillingMode);
