import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * You can't change the billing mode from EXTENDABLE_RETENTION_PRICING to FIXED_RETENTION_PRICING.
 * If BillingMode is set to EXTENDABLE_RETENTION_PRICING and you want to use FIXED_RETENTION_PRICING
 * instead, you'll need to stop ingestion on the event data store and create a new event data store
 * that uses FIXED_RETENTION_PRICING. The billing mode for the event data store determines the cost
 * for ingesting events and the default and maximum retention period for the event data store. The
 * following are the possible values: EXTENDABLE_RETENTION_PRICING - This billing mode is generally
 * recommended if you
 */
export const BillingModeUpdateEventDataStoreRequest = {
  ExtendableRetentionPricing: "EXTENDABLE_RETENTION_PRICING",
  FixedRetentionPricing: "FIXED_RETENTION_PRICING",
} as const;
export type BillingModeUpdateEventDataStoreRequest =
  | (typeof BillingModeUpdateEventDataStoreRequest)[keyof typeof BillingModeUpdateEventDataStoreRequest]
  | (string & {});

export const billingModeUpdateEventDataStoreRequestSchema: EnumSchema<BillingModeUpdateEventDataStoreRequest> =
  s.enumOf<BillingModeUpdateEventDataStoreRequest>(BillingModeUpdateEventDataStoreRequest);
