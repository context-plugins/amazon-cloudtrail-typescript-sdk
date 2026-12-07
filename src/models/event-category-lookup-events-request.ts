import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the event category. If you do not specify an event category, events of the category are
 * not returned in the response. For example, if you do not specify insight as the value of
 * EventCategory, no Insights events are returned.
 */
export const EventCategoryLookupEventsRequest = {
  Insight: "insight",
} as const;
export type EventCategoryLookupEventsRequest =
  | (typeof EventCategoryLookupEventsRequest)[keyof typeof EventCategoryLookupEventsRequest]
  | (string & {});

export const eventCategoryLookupEventsRequestSchema: EnumSchema<EventCategoryLookupEventsRequest> =
  s.enumOf<EventCategoryLookupEventsRequest>(EventCategoryLookupEventsRequest);
