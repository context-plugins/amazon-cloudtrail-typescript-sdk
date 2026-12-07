import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { importSourceSchema, type ImportSource } from "./import-source.js";

export type StartImportRequest = {
  /** The ARN of the destination event data store. Use this parameter for a new import. */
  destinations?: string[];
  importSource?: ImportSource;
  /**
   * Use with EndEventTime to bound a StartImport request, and limit imported trail events to only
   * those events logged within a specified time period. When you specify a time range, CloudTrail
   * checks the prefix and log file names to verify the names contain a date between the specified
   * StartEventTime and EndEventTime before attempting to import events.
   */
  startEventTime?: Date;
  /**
   * Use with StartEventTime to bound a StartImport request, and limit imported trail events to only
   * those events logged within a specified time period. When you specify a time range, CloudTrail
   * checks the prefix and log file names to verify the names contain a date between the specified
   * StartEventTime and EndEventTime before attempting to import events.
   */
  endEventTime?: Date;
  /** The ID of the import. Use this parameter when you are retrying an import. */
  importId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startImportRequestSchema: Schema<StartImportRequest> = s.object<StartImportRequest>(
  {
    destinations: s.optional(s.array(s.string())),
    importSource: s.optional(s.lazy(() => importSourceSchema)),
    startEventTime: s.optional(s.dateTime()),
    endEventTime: s.optional(s.dateTime()),
    importId: s.optional(s.string()),
    _keysMap: {
      destinations: "Destinations",
      importSource: "ImportSource",
      startEventTime: "StartEventTime",
      endEventTime: "EndEventTime",
      importId: "ImportId",
    },
  },
  { additionalProperties: s.json() },
);
