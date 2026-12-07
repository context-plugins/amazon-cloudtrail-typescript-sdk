import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type QueryStatisticsForDescribeQuery = {
  /** The number of events that matched a query. */
  eventsMatched?: number;
  /** The number of events that the query scanned in the event data store. */
  eventsScanned?: number;
  /**
   * The total bytes that the query scanned in the event data store. This value matches the number
   * of bytes for which your account is billed for the query, unless the query is still running.
   */
  bytesScanned?: number;
  /** The query's run time, in milliseconds. */
  executionTimeInMillis?: number;
  /** The creation time of the query. */
  creationTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queryStatisticsForDescribeQuerySchema: Schema<QueryStatisticsForDescribeQuery> =
  s.object<QueryStatisticsForDescribeQuery>(
    {
      eventsMatched: s.optional(s.int()),
      eventsScanned: s.optional(s.int()),
      bytesScanned: s.optional(s.int()),
      executionTimeInMillis: s.optional(s.int()),
      creationTime: s.optional(s.dateTime()),
      _keysMap: {
        eventsMatched: "EventsMatched",
        eventsScanned: "EventsScanned",
        bytesScanned: "BytesScanned",
        executionTimeInMillis: "ExecutionTimeInMillis",
        creationTime: "CreationTime",
      },
    },
    { additionalProperties: s.json() },
  );
