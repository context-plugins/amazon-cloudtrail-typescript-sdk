import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of a query. Values for QueryStatus include QUEUED, RUNNING, FINISHED, FAILED,
 * TIMED_OUT, or CANCELLED
 */
export const QueryStatusDescribeQueryResponse = {
  Queued: "QUEUED",
  Running: "RUNNING",
  Finished: "FINISHED",
  Failed: "FAILED",
  Cancelled: "CANCELLED",
  TimedOut: "TIMED_OUT",
} as const;
export type QueryStatusDescribeQueryResponse =
  | (typeof QueryStatusDescribeQueryResponse)[keyof typeof QueryStatusDescribeQueryResponse]
  | (string & {});

export const queryStatusDescribeQueryResponseSchema: EnumSchema<QueryStatusDescribeQueryResponse> =
  s.enumOf<QueryStatusDescribeQueryResponse>(QueryStatusDescribeQueryResponse);
