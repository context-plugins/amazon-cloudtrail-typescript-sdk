import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { insightSelectorSchema, type InsightSelector } from "./insight-selector.js";

export type GetInsightSelectorsResponse = {
  /** The Amazon Resource Name (ARN) of a trail for which you want to get Insights selectors. */
  trailArn?: string;
  /**
   * Contains the Insights types that are enabled on a trail or event data store. It also specifies
   * the event categories on which a particular Insight type is enabled. ApiCallRateInsight and
   * ApiErrorRateInsight are valid Insight types.The EventCategory field can specify Management or
   * Data events or both. For event data store, you can log Insights for management events only.
   */
  insightSelectors?: InsightSelector[];
  /** The ARN of the source event data store that enabled Insights events. */
  eventDataStoreArn?: string;
  /** The ARN of the destination event data store that logs Insights events. */
  insightsDestination?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInsightSelectorsResponseSchema: Schema<GetInsightSelectorsResponse> =
  s.object<GetInsightSelectorsResponse>(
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
