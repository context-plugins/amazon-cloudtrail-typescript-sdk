import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the import. */
export const ImportStatus = {
  Initializing: "INITIALIZING",
  InProgress: "IN_PROGRESS",
  Failed: "FAILED",
  Stopped: "STOPPED",
  Completed: "COMPLETED",
} as const;
export type ImportStatus = (typeof ImportStatus)[keyof typeof ImportStatus] | (string & {});

export const importStatusSchema: EnumSchema<ImportStatus> = s.enumOf<ImportStatus>(ImportStatus);
