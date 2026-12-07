import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the query. This can be QUEUED, RUNNING, FINISHED, FAILED, TIMED_OUT, or CANCELLED.
 */
export const QueryStatusQuery = {
  Queued: "QUEUED",
  Running: "RUNNING",
  Finished: "FINISHED",
  Failed: "FAILED",
  Cancelled: "CANCELLED",
  TimedOut: "TIMED_OUT",
} as const;
export type QueryStatusQuery = (typeof QueryStatusQuery)[keyof typeof QueryStatusQuery] | (string & {});

export const queryStatusQuerySchema: EnumSchema<QueryStatusQuery> =
  s.enumOf<QueryStatusQuery>(QueryStatusQuery);
