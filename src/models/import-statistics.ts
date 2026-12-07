import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImportStatistics = {
  /** The number of S3 prefixes found for the import. */
  prefixesFound?: number;
  /** The number of S3 prefixes that completed import. */
  prefixesCompleted?: number;
  /** The number of log files that completed import. */
  filesCompleted?: number;
  /** The number of trail events imported into the event data store. */
  eventsCompleted?: number;
  /** The number of failed entries. */
  failedEntries?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importStatisticsSchema: Schema<ImportStatistics> = s.object<ImportStatistics>(
  {
    prefixesFound: s.optional(s.int()),
    prefixesCompleted: s.optional(s.int()),
    filesCompleted: s.optional(s.int()),
    eventsCompleted: s.optional(s.int()),
    failedEntries: s.optional(s.int()),
    _keysMap: {
      prefixesFound: "PrefixesFound",
      prefixesCompleted: "PrefixesCompleted",
      filesCompleted: "FilesCompleted",
      eventsCompleted: "EventsCompleted",
      failedEntries: "FailedEntries",
    },
  },
  { additionalProperties: s.json() },
);
