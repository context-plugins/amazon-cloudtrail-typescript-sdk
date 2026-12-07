import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsCloudTrailResourcePolicyApi = {
  CloudTrail20131101DeleteResourcePolicy: "CloudTrail_20131101.DeleteResourcePolicy",
} as const;
export type XAmzTargetAwsCloudTrailResourcePolicyApi =
  | (typeof XAmzTargetAwsCloudTrailResourcePolicyApi)[keyof typeof XAmzTargetAwsCloudTrailResourcePolicyApi]
  | (string & {});

export const xAmzTargetAwsCloudTrailResourcePolicyApiSchema: EnumSchema<XAmzTargetAwsCloudTrailResourcePolicyApi> =
  s.enumOf<XAmzTargetAwsCloudTrailResourcePolicyApi>(XAmzTargetAwsCloudTrailResourcePolicyApi);
