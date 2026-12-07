import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { importSourceSchema, type ImportSource } from "./import-source.js";
import { importStatisticsSchema, type ImportStatistics } from "./import-statistics.js";
import { importStatusSchema, type ImportStatus } from "./import-status.js";

export type GetImportResponse = {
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
  /** The status of the import. */
  importStatus?: ImportStatus;
  /** The timestamp of the import's creation. */
  createdTimestamp?: Date;
  /** The timestamp of when the import was updated. */
  updatedTimestamp?: Date;
  importStatistics?: ImportStatistics;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getImportResponseSchema: Schema<GetImportResponse> = s.object<GetImportResponse>(
  {
    importId: s.optional(s.string()),
    destinations: s.optional(s.array(s.string())),
    importSource: s.optional(s.lazy(() => importSourceSchema)),
    startEventTime: s.optional(s.dateTime()),
    endEventTime: s.optional(s.dateTime()),
    importStatus: s.optional(s.lazy(() => importStatusSchema)),
    createdTimestamp: s.optional(s.dateTime()),
    updatedTimestamp: s.optional(s.dateTime()),
    importStatistics: s.optional(s.lazy(() => importStatisticsSchema)),
    _keysMap: {
      importId: "ImportId",
      destinations: "Destinations",
      importSource: "ImportSource",
      startEventTime: "StartEventTime",
      endEventTime: "EndEventTime",
      importStatus: "ImportStatus",
      createdTimestamp: "CreatedTimestamp",
      updatedTimestamp: "UpdatedTimestamp",
      importStatistics: "ImportStatistics",
    },
  },
  { additionalProperties: s.json() },
);
