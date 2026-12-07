import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  eventCategoryLookupEventsRequestSchema,
  type EventCategoryLookupEventsRequest,
} from "./event-category-lookup-events-request.js";
import { lookupAttributeSchema, type LookupAttribute } from "./lookup-attribute.js";

export type LookupEventsRequestAwsCloudTrailOperationsApi = {
  /** Contains a list of lookup attributes. Currently the list can contain only one item. */
  lookupAttributes?: LookupAttribute[];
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
  /**
   * Specifies the event category. If you do not specify an event category, events of the category
   * are not returned in the response. For example, if you do not specify insight as the value of
   * EventCategory, no Insights events are returned.
   */
  eventCategory?: EventCategoryLookupEventsRequest;
  /** The number of events to return. Possible values are 1 through 50. The default is 50. */
  maxResults?: number;
  /**
   * The token to use to get the next page of results after a previous API call. This token must be
   * passed in with the same parameters that were specified in the original call. For example, if
   * the original call specified an AttributeKey of 'Username' with a value of 'root', the call with
   * NextToken should include those same parameters.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lookupEventsRequestAwsCloudTrailOperationsApiSchema: Schema<LookupEventsRequestAwsCloudTrailOperationsApi> =
  s.object<LookupEventsRequestAwsCloudTrailOperationsApi>(
    {
      lookupAttributes: s.optional(s.array(s.lazy(() => lookupAttributeSchema))),
      startTime: s.optional(s.dateTime()),
      endTime: s.optional(s.dateTime()),
      eventCategory: s.optional(s.lazy(() => eventCategoryLookupEventsRequestSchema)),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        lookupAttributes: "LookupAttributes",
        startTime: "StartTime",
        endTime: "EndTime",
        eventCategory: "EventCategory",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
