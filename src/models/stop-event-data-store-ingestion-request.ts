import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StopEventDataStoreIngestionRequest = {
  /**
   * The ARN (or ID suffix of the ARN) of the event data store for which you want to stop ingestion.
   */
  eventDataStore: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopEventDataStoreIngestionRequestSchema: Schema<StopEventDataStoreIngestionRequest> =
  s.object<StopEventDataStoreIngestionRequest>(
    {
      eventDataStore: s.string(),
      _keysMap: {
        eventDataStore: "EventDataStore",
      },
    },
    { additionalProperties: s.json() },
  );
