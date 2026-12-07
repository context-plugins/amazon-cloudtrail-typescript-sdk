import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetInsightSelectorsRequest = {
  /**
   * Specifies the name of the trail or trail ARN. If you specify a trail name, the string must meet
   * the following requirements: Contain only ASCII letters (a-z, A-Z), numbers (0-9), periods (.),
   * underscores (_), or dashes (-) Start with a letter or number, and end with a letter or number
   * Be between 3 and 128 characters Have no adjacent periods, underscores or dashes. Names like
   * my-_namespace and my--namespace are not valid. Not be in IP address format (for example,
   * 192.168.5.4) If you specify a trail ARN, it must be in the format:
   * arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail You cannot
   */
  trailName?: string;
  /**
   * Specifies the ARN (or ID suffix of the ARN) of the event data store for which you want to get
   * Insights selectors. You cannot use this parameter with the TrailName parameter.
   */
  eventDataStore?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInsightSelectorsRequestSchema: Schema<GetInsightSelectorsRequest> =
  s.object<GetInsightSelectorsRequest>(
    {
      trailName: s.optional(s.string()),
      eventDataStore: s.optional(s.string()),
      _keysMap: {
        trailName: "TrailName",
        eventDataStore: "EventDataStore",
      },
    },
    { additionalProperties: s.json() },
  );
