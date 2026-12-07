import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { importSourceSchema, type ImportSource } from "./import-source.js";
import {
  importStatusStartImportResponseSchema,
  type ImportStatusStartImportResponse,
} from "./import-status-start-import-response.js";

export type StartImportResponse = {
  /** The ID of the import. */
  importId?: string;
  /** The ARN of the destination event data store. */
  destinations?: string[];
  importSource?: ImportSource;
  /**
   * Used with EndEventTime to bound a StartImport request, and limit imported trail events to only
   * those events logged within a specified time period.
   */
  startEventTime?: Date;
  /**
   * Used with StartEventTime to bound a StartImport request, and limit imported trail events to
   * only those events logged within a specified time period.
   */
  endEventTime?: Date;
  /**
   * Shows the status of the import after a StartImport request. An import finishes with a status of
   * COMPLETED if there were no failures, or FAILED if there were failures.
   */
  importStatus?: ImportStatusStartImportResponse;
  /** The timestamp for the import's creation. */
  createdTimestamp?: Date;
  /** The timestamp of the import's last update, if applicable. */
  updatedTimestamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startImportResponseSchema: Schema<StartImportResponse> = s.object<StartImportResponse>(
  {
    importId: s.optional(s.string()),
    destinations: s.optional(s.array(s.string())),
    importSource: s.optional(s.lazy(() => importSourceSchema)),
    startEventTime: s.optional(s.dateTime()),
    endEventTime: s.optional(s.dateTime()),
    importStatus: s.optional(s.lazy(() => importStatusStartImportResponseSchema)),
    createdTimestamp: s.optional(s.dateTime()),
    updatedTimestamp: s.optional(s.dateTime()),
    _keysMap: {
      importId: "ImportId",
      destinations: "Destinations",
      importSource: "ImportSource",
      startEventTime: "StartEventTime",
      endEventTime: "EndEventTime",
      importStatus: "ImportStatus",
      createdTimestamp: "CreatedTimestamp",
      updatedTimestamp: "UpdatedTimestamp",
    },
  },
  { additionalProperties: s.json() },
);
