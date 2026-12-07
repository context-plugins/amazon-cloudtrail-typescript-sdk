import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the event data store. */
export const StatusRestoreEventDataStoreResponse = {
  Created: "CREATED",
  Enabled: "ENABLED",
  PendingDeletion: "PENDING_DELETION",
  StartingIngestion: "STARTING_INGESTION",
  StoppingIngestion: "STOPPING_INGESTION",
  StoppedIngestion: "STOPPED_INGESTION",
} as const;
export type StatusRestoreEventDataStoreResponse =
  | (typeof StatusRestoreEventDataStoreResponse)[keyof typeof StatusRestoreEventDataStoreResponse]
  | (string & {});

export const statusRestoreEventDataStoreResponseSchema: EnumSchema<StatusRestoreEventDataStoreResponse> =
  s.enumOf<StatusRestoreEventDataStoreResponse>(StatusRestoreEventDataStoreResponse);
