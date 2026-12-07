import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type QueryStatistics = {
  /** The number of results returned. */
  resultsCount?: number;
  /** The total number of results returned by a query. */
  totalResultsCount?: number;
  /**
   * The total bytes that the query scanned in the event data store. This value matches the number
   * of bytes for which your account is billed for the query, unless the query is still running.
   */
  bytesScanned?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queryStatisticsSchema: Schema<QueryStatistics> = s.object<QueryStatistics>(
  {
    resultsCount: s.optional(s.int()),
    totalResultsCount: s.optional(s.int()),
    bytesScanned: s.optional(s.int()),
    _keysMap: {
      resultsCount: "ResultsCount",
      totalResultsCount: "TotalResultsCount",
      bytesScanned: "BytesScanned",
    },
  },
  { additionalProperties: s.json() },
);
