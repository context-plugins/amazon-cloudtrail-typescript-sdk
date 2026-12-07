import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the import. */
export const StatusAwsCloudTrailOperationsApi = {
  Failed: "FAILED",
  Retry: "RETRY",
  Succeeded: "SUCCEEDED",
} as const;
export type StatusAwsCloudTrailOperationsApi =
  | (typeof StatusAwsCloudTrailOperationsApi)[keyof typeof StatusAwsCloudTrailOperationsApi]
  | (string & {});

export const statusAwsCloudTrailOperationsApiSchema: EnumSchema<StatusAwsCloudTrailOperationsApi> =
  s.enumOf<StatusAwsCloudTrailOperationsApi>(StatusAwsCloudTrailOperationsApi);
