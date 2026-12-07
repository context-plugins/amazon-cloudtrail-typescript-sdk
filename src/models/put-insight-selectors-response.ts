import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { insightSelectorSchema, type InsightSelector } from "./insight-selector.js";

export type PutInsightSelectorsResponse = {
  /**
   * The Amazon Resource Name (ARN) of a trail for which you want to change or add Insights
   * selectors.
   */
  trailArn?: string;
  /**
   * Contains the Insights types you want to log on a specific category of events in a trail or
   * event data store. ApiCallRateInsight and ApiErrorRateInsight are valid Insight types.The
   * EventCategory field can specify Management or Data events or both. For event data store, you
   * can only log Insights for management events only.
   */
  insightSelectors?: InsightSelector[];
  /**
   * The Amazon Resource Name (ARN) of the source event data store for which you want to change or
   * add Insights selectors.
   */
  eventDataStoreArn?: string;
  /** The ARN of the destination event data store that logs Insights events. */
  insightsDestination?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putInsightSelectorsResponseSchema: Schema<PutInsightSelectorsResponse> =
  s.object<PutInsightSelectorsResponse>(
    {
      trailArn: s.optional(s.string()),
      insightSelectors: s.optional(s.array(s.lazy(() => insightSelectorSchema))),
      eventDataStoreArn: s.optional(s.string()),
      insightsDestination: s.optional(s.string()),
      _keysMap: {
        trailArn: "TrailARN",
        insightSelectors: "InsightSelectors",
        eventDataStoreArn: "EventDataStoreArn",
        insightsDestination: "InsightsDestination",
      },
    },
    { additionalProperties: s.json() },
  );
