import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Shows the status of the import after a StartImport request. An import finishes with a status of
 * COMPLETED if there were no failures, or FAILED if there were failures.
 */
export const ImportStatusStartImportResponse = {
  Initializing: "INITIALIZING",
  InProgress: "IN_PROGRESS",
  Failed: "FAILED",
  Stopped: "STOPPED",
  Completed: "COMPLETED",
} as const;
export type ImportStatusStartImportResponse =
  | (typeof ImportStatusStartImportResponse)[keyof typeof ImportStatusStartImportResponse]
  | (string & {});

export const importStatusStartImportResponseSchema: EnumSchema<ImportStatusStartImportResponse> =
  s.enumOf<ImportStatusStartImportResponse>(ImportStatusStartImportResponse);
