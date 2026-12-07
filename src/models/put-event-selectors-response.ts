import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { advancedEventSelectorSchema, type AdvancedEventSelector } from "./advanced-event-selector.js";
import { eventSelectorSchema, type EventSelector } from "./event-selector.js";

export type PutEventSelectorsResponse = {
  /**
   * Specifies the ARN of the trail that was updated with event selectors. The following is the
   * format of a trail ARN. arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail
   */
  trailArn?: string;
  /** Specifies the event selectors configured for your trail. */
  eventSelectors?: EventSelector[];
  /** Specifies the advanced event selectors configured for your trail. */
  advancedEventSelectors?: AdvancedEventSelector[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putEventSelectorsResponseSchema: Schema<PutEventSelectorsResponse> =
  s.object<PutEventSelectorsResponse>(
    {
      trailArn: s.optional(s.string()),
      eventSelectors: s.optional(s.array(s.lazy(() => eventSelectorSchema))),
      advancedEventSelectors: s.optional(s.array(s.lazy(() => advancedEventSelectorSchema))),
      _keysMap: {
        trailArn: "TrailARN",
        eventSelectors: "EventSelectors",
        advancedEventSelectors: "AdvancedEventSelectors",
      },
    },
    { additionalProperties: s.json() },
  );
