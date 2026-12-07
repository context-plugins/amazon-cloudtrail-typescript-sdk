import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListInsightsDataRequest = {
  /** The Amazon Resource Name(ARN) of the trail for which you want to retrieve Insights events. */
  insightSource: string;
  /**
   * Specifies the category of events returned. To fetch Insights events, specify InsightsEvents as
   * the value of DataType
   *
   * @default "InsightsEvents"
   */
  dataType?: "InsightsEvents";
  /** Contains a map of dimensions. Currently the map can contain only one item. */
  dimensions?: Record<string, string>;
  /**
   * Specifies that only events that occur after or at the specified time are returned. If the
   * specified start time is after the specified end time, an error is returned.
   */
  startTime?: Date;
  /**
   * Specifies that only events that occur before or at the specified time are returned. If the
   * specified end time is before the specified start time, an error is returned.
   */
  endTime?: Date;
  /** The number of events to return. Possible values are 1 through 50. The default is 50. */
  maxResults?: number;
  /**
   * The token to use to get the next page of results after a previous API call. This token must be
   * passed in with the same parameters that were specified in the original call. For example, if
   * the original call specified a EventName as a dimension with PutObject as a value, the call with
   * NextToken should include those same parameters.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listInsightsDataRequestSchema: Schema<ListInsightsDataRequest> =
  s.object<ListInsightsDataRequest>(
    {
      insightSource: s.string(),
      dataType: s.defaulted(s.literal("InsightsEvents"), "InsightsEvents"),
      dimensions: s.optional(s.record(s.string(), s.string())),
      startTime: s.optional(s.dateTime()),
      endTime: s.optional(s.dateTime()),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        insightSource: "InsightSource",
        dataType: "DataType",
        dimensions: "Dimensions",
        startTime: "StartTime",
        endTime: "EndTime",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
