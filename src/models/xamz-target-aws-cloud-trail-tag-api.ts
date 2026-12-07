import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsCloudTrailTagApi = {
  CloudTrail20131101AddTags: "CloudTrail_20131101.AddTags",
} as const;
export type XAmzTargetAwsCloudTrailTagApi =
  | (typeof XAmzTargetAwsCloudTrailTagApi)[keyof typeof XAmzTargetAwsCloudTrailTagApi]
  | (string & {});

export const xAmzTargetAwsCloudTrailTagApiSchema: EnumSchema<XAmzTargetAwsCloudTrailTagApi> =
  s.enumOf<XAmzTargetAwsCloudTrailTagApi>(XAmzTargetAwsCloudTrailTagApi);
