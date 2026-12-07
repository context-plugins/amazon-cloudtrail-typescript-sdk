import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventSchema, type Event } from "./event.js";

export type LookupEventsResponse = {
  /**
   * A list of events returned based on the lookup attributes specified and the CloudTrail event.
   * The events list is sorted by time. The most recent event is listed first.
   */
  events?: Event[];
  /**
   * The token to use to get the next page of results after a previous API call. If the token does
   * not appear, there are no more results to return. The token must be passed in with the same
   * parameters as the previous call. For example, if the original call specified an AttributeKey of
   * 'Username' with a value of 'root', the call with NextToken should include those same
   * parameters.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lookupEventsResponseSchema: Schema<LookupEventsResponse> = s.object<LookupEventsResponse>(
  {
    events: s.optional(s.array(s.lazy(() => eventSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      events: "Events",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
