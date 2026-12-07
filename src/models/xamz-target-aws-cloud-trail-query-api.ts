import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsCloudTrailQueryApi = {
  CloudTrail20131101CancelQuery: "CloudTrail_20131101.CancelQuery",
} as const;
export type XAmzTargetAwsCloudTrailQueryApi =
  | (typeof XAmzTargetAwsCloudTrailQueryApi)[keyof typeof XAmzTargetAwsCloudTrailQueryApi]
  | (string & {});

export const xAmzTargetAwsCloudTrailQueryApiSchema: EnumSchema<XAmzTargetAwsCloudTrailQueryApi> =
  s.enumOf<XAmzTargetAwsCloudTrailQueryApi>(XAmzTargetAwsCloudTrailQueryApi);
