import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  eventCategoryAwsCloudTrailOperationsApiSchema,
  type EventCategoryAwsCloudTrailOperationsApi,
} from "./event-category-aws-cloud-trail-operations-api.js";
import { insightTypeSchema, type InsightType } from "./insight-type.js";

export type InsightSelector = {
  /**
   * The type of Insights events to log on a trail or event data store. ApiCallRateInsight and
   * ApiErrorRateInsight are valid Insight types. The ApiCallRateInsight Insights type analyzes
   * write-only management API calls or read and write data API calls that are aggregated per minute
   * against a baseline API call volume. The ApiErrorRateInsight Insights type analyzes management
   * and data API calls that result in error codes. The error is shown if the API call is
   * unsuccessful.
   */
  insightType?: InsightType;
  /**
   * Select the event category on which Insights should be enabled. If EventCategories is not
   * provided, the specified Insights types are enabled on management API calls by default. If
   * EventCategories is provided, the given event categories will overwrite the existing ones. For
   * example, if a trail already has Insights enabled on management events, and then a
   * PutInsightSelectors request is made with only data events specified in EventCategories,
   * Insights on management events will be disabled.
   */
  eventCategories?: EventCategoryAwsCloudTrailOperationsApi[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const insightSelectorSchema: Schema<InsightSelector> = s.object<InsightSelector>(
  {
    insightType: s.optional(s.lazy(() => insightTypeSchema)),
    eventCategories: s.optional(s.array(s.lazy(() => eventCategoryAwsCloudTrailOperationsApiSchema))),
    _keysMap: {
      insightType: "InsightType",
      eventCategories: "EventCategories",
    },
  },
  { additionalProperties: s.json() },
);
