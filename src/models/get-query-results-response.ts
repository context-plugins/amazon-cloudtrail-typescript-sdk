import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { queryStatisticsSchema, type QueryStatistics } from "./query-statistics.js";
import { queryStatusSchema, type QueryStatus } from "./query-status.js";

export type GetQueryResultsResponse = {
  /**
   * The status of the query. Values include QUEUED, RUNNING, FINISHED, FAILED, TIMED_OUT, or
   * CANCELLED.
   */
  queryStatus?: QueryStatus;
  queryStatistics?: QueryStatistics;
  /** Contains the individual event results of the query. */
  queryResultRows?: string[][];
  /** A token you can use to get the next page of query results. */
  nextToken?: string;
  /** The error message returned if a query failed. */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getQueryResultsResponseSchema: Schema<GetQueryResultsResponse> =
  s.object<GetQueryResultsResponse>(
    {
      queryStatus: s.optional(s.lazy(() => queryStatusSchema)),
      queryStatistics: s.optional(s.lazy(() => queryStatisticsSchema)),
      queryResultRows: s.optional(s.array(s.array(s.string()))),
      nextToken: s.optional(s.string()),
      errorMessage: s.optional(s.string()),
      _keysMap: {
        queryStatus: "QueryStatus",
        queryStatistics: "QueryStatistics",
        queryResultRows: "QueryResultRows",
        nextToken: "NextToken",
        errorMessage: "ErrorMessage",
      },
    },
    { additionalProperties: s.json() },
  );
