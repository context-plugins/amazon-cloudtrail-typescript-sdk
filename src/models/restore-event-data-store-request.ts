import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RestoreEventDataStoreRequest = {
  /** The ARN (or the ID suffix of the ARN) of the event data store that you want to restore. */
  eventDataStore: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const restoreEventDataStoreRequestSchema: Schema<RestoreEventDataStoreRequest> =
  s.object<RestoreEventDataStoreRequest>(
    {
      eventDataStore: s.string(),
      _keysMap: {
        eventDataStore: "EventDataStore",
      },
    },
    { additionalProperties: s.json() },
  );
