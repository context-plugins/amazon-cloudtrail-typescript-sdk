import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of an event data store. */
export const StatusVariantRnmrbt = {
  Created: "CREATED",
  Enabled: "ENABLED",
  PendingDeletion: "PENDING_DELETION",
  StartingIngestion: "STARTING_INGESTION",
  StoppingIngestion: "STOPPING_INGESTION",
  StoppedIngestion: "STOPPED_INGESTION",
} as const;
export type StatusVariantRnmrbt =
  | (typeof StatusVariantRnmrbt)[keyof typeof StatusVariantRnmrbt]
  | (string & {});

export const statusVariantRnmrbtSchema: EnumSchema<StatusVariantRnmrbt> =
  s.enumOf<StatusVariantRnmrbt>(StatusVariantRnmrbt);
