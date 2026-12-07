import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of Insights events to log on a trail or event data store. ApiCallRateInsight and
 * ApiErrorRateInsight are valid Insight types. The ApiCallRateInsight Insights type analyzes
 * write-only management API calls or read and write data API calls that are aggregated per minute
 * against a baseline API call volume. The ApiErrorRateInsight Insights type analyzes management and
 * data API calls that result in error codes. The error is shown if the API call is unsuccessful.
 */
export const InsightType = {
  ApiCallRateInsight: "ApiCallRateInsight",
  ApiErrorRateInsight: "ApiErrorRateInsight",
} as const;
export type InsightType = (typeof InsightType)[keyof typeof InsightType] | (string & {});

export const insightTypeSchema: EnumSchema<InsightType> = s.enumOf<InsightType>(InsightType);
