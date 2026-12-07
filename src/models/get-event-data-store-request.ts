import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetEventDataStoreRequest = {
  /** The ARN (or ID suffix of the ARN) of the event data store about which you want information. */
  eventDataStore: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEventDataStoreRequestSchema: Schema<GetEventDataStoreRequest> =
  s.object<GetEventDataStoreRequest>(
    {
      eventDataStore: s.string(),
      _keysMap: {
        eventDataStore: "EventDataStore",
      },
    },
    { additionalProperties: s.json() },
  );
