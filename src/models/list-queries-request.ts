import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  queryStatusListQueriesRequestSchema,
  type QueryStatusListQueriesRequest,
} from "./query-status-list-queries-request.js";

export type ListQueriesRequest = {
  /** The ARN (or the ID suffix of the ARN) of an event data store on which queries were run. */
  eventDataStore: string;
  /** A token you can use to get the next page of results. */
  nextToken?: string;
  /** The maximum number of queries to show on a page. */
  maxResults?: number;
  /**
   * Use with EndTime to bound a ListQueries request, and limit its results to only those queries
   * run within a specified time period.
   */
  startTime?: Date;
  /**
   * Use with StartTime to bound a ListQueries request, and limit its results to only those queries
   * run within a specified time period.
   */
  endTime?: Date;
  /**
   * The status of queries that you want to return in results. Valid values for QueryStatus include
   * QUEUED, RUNNING, FINISHED, FAILED, TIMED_OUT, or CANCELLED.
   */
  queryStatus?: QueryStatusListQueriesRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listQueriesRequestSchema: Schema<ListQueriesRequest> = s.object<ListQueriesRequest>(
  {
    eventDataStore: s.string(),
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
    startTime: s.optional(s.dateTime()),
    endTime: s.optional(s.dateTime()),
    queryStatus: s.optional(s.lazy(() => queryStatusListQueriesRequestSchema)),
    _keysMap: {
      eventDataStore: "EventDataStore",
      nextToken: "NextToken",
      maxResults: "MaxResults",
      startTime: "StartTime",
      endTime: "EndTime",
      queryStatus: "QueryStatus",
    },
  },
  { additionalProperties: s.json() },
);
