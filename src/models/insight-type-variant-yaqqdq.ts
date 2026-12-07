import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of CloudTrail Insights event, which is either ApiCallRateInsight or ApiErrorRateInsight.
 * The ApiCallRateInsight Insights type analyzes write-only management API calls that are aggregated
 * per minute against a baseline API call volume. The ApiErrorRateInsight Insights type analyzes
 * management API calls that result in error codes.
 */
export const InsightTypeVariantYaqqdq = {
  ApiCallRateInsight: "ApiCallRateInsight",
  ApiErrorRateInsight: "ApiErrorRateInsight",
} as const;
export type InsightTypeVariantYaqqdq =
  | (typeof InsightTypeVariantYaqqdq)[keyof typeof InsightTypeVariantYaqqdq]
  | (string & {});

export const insightTypeVariantYaqqdqSchema: EnumSchema<InsightTypeVariantYaqqdq> =
  s.enumOf<InsightTypeVariantYaqqdq>(InsightTypeVariantYaqqdq);
