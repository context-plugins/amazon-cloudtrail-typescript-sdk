import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  insightTypeVariantYaqqdqSchema,
  type InsightTypeVariantYaqqdq,
} from "./insight-type-variant-yaqqdq.js";

export type ListInsightsMetricDataResponse = {
  /**
   * Specifies the ARN of the trail. This is only returned when Insights is enabled on a trail
   * logging data events.
   */
  trailArn?: string;
  /**
   * The Amazon Web Services service to which the request was made, such as iam.amazonaws.com or
   * s3.amazonaws.com.
   */
  eventSource?: string;
  /**
   * The name of the event, typically the Amazon Web Services API on which unusual levels of
   * activity were recorded.
   */
  eventName?: string;
  /**
   * The type of CloudTrail Insights event, which is either ApiCallRateInsight or
   * ApiErrorRateInsight. The ApiCallRateInsight Insights type analyzes write-only management API
   * calls that are aggregated per minute against a baseline API call volume. The
   * ApiErrorRateInsight Insights type analyzes management API calls that result in error codes.
   */
  insightType?: InsightTypeVariantYaqqdq;
  /**
   * Only returned if InsightType parameter was set to ApiErrorRateInsight. If returning metrics for
   * the ApiErrorRateInsight Insights type, this is the error to retrieve data for. For example,
   * AccessDenied.
   */
  errorCode?: string;
  /** List of timestamps at intervals corresponding to the specified time period. */
  timestamps?: Date[];
  /**
   * List of values representing the API call rate or error rate at each timestamp. The number of
   * values is equal to the number of timestamps.
   */
  values?: number[];
  /**
   * Only returned if the full results could not be returned in a single query. You can set the
   * NextToken parameter in the next request to this value to continue retrieval.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listInsightsMetricDataResponseSchema: Schema<ListInsightsMetricDataResponse> =
  s.object<ListInsightsMetricDataResponse>(
    {
      trailArn: s.optional(s.string()),
      eventSource: s.optional(s.string()),
      eventName: s.optional(s.string()),
      insightType: s.optional(s.lazy(() => insightTypeVariantYaqqdqSchema)),
      errorCode: s.optional(s.string()),
      timestamps: s.optional(s.array(s.dateTime())),
      values: s.optional(s.array(s.float64())),
      nextToken: s.optional(s.string()),
      _keysMap: {
        trailArn: "TrailARN",
        eventSource: "EventSource",
        eventName: "EventName",
        insightType: "InsightType",
        errorCode: "ErrorCode",
        timestamps: "Timestamps",
        values: "Values",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
