import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IngestionStatus = {
  /** The time stamp of the most recent successful ingestion of events for the channel. */
  latestIngestionSuccessTime?: Date;
  /** The event ID of the most recent successful ingestion of events. */
  latestIngestionSuccessEventId?: string;
  /** The error code for the most recent failure to ingest events. */
  latestIngestionErrorCode?: string;
  /** The time stamp of the most recent attempt to ingest events on the channel. */
  latestIngestionAttemptTime?: Date;
  /** The event ID of the most recent attempt to ingest events. */
  latestIngestionAttemptEventId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ingestionStatusSchema: Schema<IngestionStatus> = s.object<IngestionStatus>(
  {
    latestIngestionSuccessTime: s.optional(s.dateTime()),
    latestIngestionSuccessEventId: s.optional(s.string()),
    latestIngestionErrorCode: s.optional(s.string()),
    latestIngestionAttemptTime: s.optional(s.dateTime()),
    latestIngestionAttemptEventId: s.optional(s.string()),
    _keysMap: {
      latestIngestionSuccessTime: "LatestIngestionSuccessTime",
      latestIngestionSuccessEventId: "LatestIngestionSuccessEventID",
      latestIngestionErrorCode: "LatestIngestionErrorCode",
      latestIngestionAttemptTime: "LatestIngestionAttemptTime",
      latestIngestionAttemptEventId: "LatestIngestionAttemptEventID",
    },
  },
  { additionalProperties: s.json() },
);
