import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Shows the status of a query after a CancelQuery request. Typically, the values shown are either
 * RUNNING or CANCELLED.
 */
export const QueryStatusAwsCloudTrailQueryApi = {
  Queued: "QUEUED",
  Running: "RUNNING",
  Finished: "FINISHED",
  Failed: "FAILED",
  Cancelled: "CANCELLED",
  TimedOut: "TIMED_OUT",
} as const;
export type QueryStatusAwsCloudTrailQueryApi =
  | (typeof QueryStatusAwsCloudTrailQueryApi)[keyof typeof QueryStatusAwsCloudTrailQueryApi]
  | (string & {});

export const queryStatusAwsCloudTrailQueryApiSchema: EnumSchema<QueryStatusAwsCloudTrailQueryApi> =
  s.enumOf<QueryStatusAwsCloudTrailQueryApi>(QueryStatusAwsCloudTrailQueryApi);
