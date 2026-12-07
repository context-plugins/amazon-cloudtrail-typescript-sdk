import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceSchema, type Resource } from "./resource.js";

export type Event = {
  /** The CloudTrail ID of the event returned. */
  eventId?: string;
  /** The name of the event returned. */
  eventName?: string;
  /** Information about whether the event is a write event or a read event. */
  readOnly?: string;
  /**
   * The Amazon Web Services access key ID that was used to sign the request. If the request was
   * made with temporary security credentials, this is the access key ID of the temporary
   * credentials.
   */
  accessKeyId?: string;
  /** The date and time of the event returned. */
  eventTime?: Date;
  /** The Amazon Web Services service to which the request was made. */
  eventSource?: string;
  /** A user name or role name of the requester that called the API in the event returned. */
  username?: string;
  /** A list of resources referenced by the event returned. */
  resources?: Resource[];
  /** A JSON string that contains a representation of the event returned. */
  cloudTrailEvent?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventSchema: Schema<Event> = s.object<Event>(
  {
    eventId: s.optional(s.string()),
    eventName: s.optional(s.string()),
    readOnly: s.optional(s.string()),
    accessKeyId: s.optional(s.string()),
    eventTime: s.optional(s.dateTime()),
    eventSource: s.optional(s.string()),
    username: s.optional(s.string()),
    resources: s.optional(s.array(s.lazy(() => resourceSchema))),
    cloudTrailEvent: s.optional(s.string()),
    _keysMap: {
      eventId: "EventId",
      eventName: "EventName",
      readOnly: "ReadOnly",
      accessKeyId: "AccessKeyId",
      eventTime: "EventTime",
      eventSource: "EventSource",
      username: "Username",
      resources: "Resources",
      cloudTrailEvent: "CloudTrailEvent",
    },
  },
  { additionalProperties: s.json() },
);
