import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the query. Values include QUEUED, RUNNING, FINISHED, FAILED, TIMED_OUT, or
 * CANCELLED.
 */
export const QueryStatus = {
  Queued: "QUEUED",
  Running: "RUNNING",
  Finished: "FINISHED",
  Failed: "FAILED",
  Cancelled: "CANCELLED",
  TimedOut: "TIMED_OUT",
} as const;
export type QueryStatus = (typeof QueryStatus)[keyof typeof QueryStatus] | (string & {});

export const queryStatusSchema: EnumSchema<QueryStatus> = s.enumOf<QueryStatus>(QueryStatus);
