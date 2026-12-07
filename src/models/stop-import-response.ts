import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { importSourceSchema, type ImportSource } from "./import-source.js";
import { importStatisticsSchema, type ImportStatistics } from "./import-statistics.js";
import { importStatusSchema, type ImportStatus } from "./import-status.js";

export type StopImportResponse = {
  /** The ID for the import. */
  importId?: string;
  importSource?: ImportSource;
  /** The ARN of the destination event data store. */
  destinations?: string[];
  /** The status of the import. */
  importStatus?: ImportStatus;
  /** The timestamp of the import's creation. */
  createdTimestamp?: Date;
  /** The timestamp of the import's last update. */
  updatedTimestamp?: Date;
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
  importStatistics?: ImportStatistics;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopImportResponseSchema: Schema<StopImportResponse> = s.object<StopImportResponse>(
  {
    importId: s.optional(s.string()),
    importSource: s.optional(s.lazy(() => importSourceSchema)),
    destinations: s.optional(s.array(s.string())),
    importStatus: s.optional(s.lazy(() => importStatusSchema)),
    createdTimestamp: s.optional(s.dateTime()),
    updatedTimestamp: s.optional(s.dateTime()),
    startEventTime: s.optional(s.dateTime()),
    endEventTime: s.optional(s.dateTime()),
    importStatistics: s.optional(s.lazy(() => importStatisticsSchema)),
    _keysMap: {
      importId: "ImportId",
      importSource: "ImportSource",
      destinations: "Destinations",
      importStatus: "ImportStatus",
      createdTimestamp: "CreatedTimestamp",
      updatedTimestamp: "UpdatedTimestamp",
      startEventTime: "StartEventTime",
      endEventTime: "EndEventTime",
      importStatistics: "ImportStatistics",
    },
  },
  { additionalProperties: s.json() },
);
