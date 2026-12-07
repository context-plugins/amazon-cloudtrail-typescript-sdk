import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { insightSelectorSchema, type InsightSelector } from "./insight-selector.js";

export type PutInsightSelectorsRequest = {
  /**
   * The name of the CloudTrail trail for which you want to change or add Insights selectors. You
   * cannot use this parameter with the EventDataStore and InsightsDestination parameters.
   */
  trailName?: string;
  /**
   * Contains the Insights types you want to log on a specific category of events on a trail or
   * event data store. ApiCallRateInsight and ApiErrorRateInsight are valid Insight types.The
   * EventCategory field can specify Management or Data events or both. For event data store, you
   * can log Insights for management events only. The ApiCallRateInsight Insights type analyzes
   * write-only management API calls or read and write data API calls that are aggregated per minute
   * against a baseline API call volume. The ApiErrorRateInsight Insights type analyzes management
   * and data API calls that result in error codes.
   */
  insightSelectors: InsightSelector[];
  /**
   * The ARN (or ID suffix of the ARN) of the source event data store for which you want to change
   * or add Insights selectors. To enable Insights on an event data store, you must provide both the
   * EventDataStore and InsightsDestination parameters. You cannot use this parameter with the
   * TrailName parameter.
   */
  eventDataStore?: string;
  /**
   * The ARN (or ID suffix of the ARN) of the destination event data store that logs Insights
   * events. To enable Insights on an event data store, you must provide both the EventDataStore and
   * InsightsDestination parameters. You cannot use this parameter with the TrailName parameter.
   */
  insightsDestination?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putInsightSelectorsRequestSchema: Schema<PutInsightSelectorsRequest> =
  s.object<PutInsightSelectorsRequest>(
    {
      trailName: s.optional(s.string()),
      insightSelectors: s.array(s.lazy(() => insightSelectorSchema)),
      eventDataStore: s.optional(s.string()),
      insightsDestination: s.optional(s.string()),
      _keysMap: {
        trailName: "TrailName",
        insightSelectors: "InsightSelectors",
        eventDataStore: "EventDataStore",
        insightsDestination: "InsightsDestination",
      },
    },
    { additionalProperties: s.json() },
  );
