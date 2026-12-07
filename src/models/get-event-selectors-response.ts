import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { advancedEventSelectorSchema, type AdvancedEventSelector } from "./advanced-event-selector.js";
import { eventSelectorSchema, type EventSelector } from "./event-selector.js";

export type GetEventSelectorsResponse = {
  /** The specified trail ARN that has the event selectors. */
  trailArn?: string;
  /** The event selectors that are configured for the trail. */
  eventSelectors?: EventSelector[];
  /** The advanced event selectors that are configured for the trail. */
  advancedEventSelectors?: AdvancedEventSelector[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEventSelectorsResponseSchema: Schema<GetEventSelectorsResponse> =
  s.object<GetEventSelectorsResponse>(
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
