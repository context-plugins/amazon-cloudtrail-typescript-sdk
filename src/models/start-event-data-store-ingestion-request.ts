import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartEventDataStoreIngestionRequest = {
  /**
   * The ARN (or ID suffix of the ARN) of the event data store for which you want to start
   * ingestion.
   */
  eventDataStore: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startEventDataStoreIngestionRequestSchema: Schema<StartEventDataStoreIngestionRequest> =
  s.object<StartEventDataStoreIngestionRequest>(
    {
      eventDataStore: s.string(),
      _keysMap: {
        eventDataStore: "EventDataStore",
      },
    },
    { additionalProperties: s.json() },
  );
