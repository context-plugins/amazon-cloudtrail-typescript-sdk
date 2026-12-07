import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of queries that you want to return in results. Valid values for QueryStatus include
 * QUEUED, RUNNING, FINISHED, FAILED, TIMED_OUT, or CANCELLED.
 */
export const QueryStatusListQueriesRequest = {
  Queued: "QUEUED",
  Running: "RUNNING",
  Finished: "FINISHED",
  Failed: "FAILED",
  Cancelled: "CANCELLED",
  TimedOut: "TIMED_OUT",
} as const;
export type QueryStatusListQueriesRequest =
  | (typeof QueryStatusListQueriesRequest)[keyof typeof QueryStatusListQueriesRequest]
  | (string & {});

export const queryStatusListQueriesRequestSchema: EnumSchema<QueryStatusListQueriesRequest> =
  s.enumOf<QueryStatusListQueriesRequest>(QueryStatusListQueriesRequest);
