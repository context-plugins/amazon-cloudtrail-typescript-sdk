import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsCloudTrailTrailsApi = {
  CloudTrail20131101CreateTrail: "CloudTrail_20131101.CreateTrail",
} as const;
export type XAmzTargetAwsCloudTrailTrailsApi =
  | (typeof XAmzTargetAwsCloudTrailTrailsApi)[keyof typeof XAmzTargetAwsCloudTrailTrailsApi]
  | (string & {});

export const xAmzTargetAwsCloudTrailTrailsApiSchema: EnumSchema<XAmzTargetAwsCloudTrailTrailsApi> =
  s.enumOf<XAmzTargetAwsCloudTrailTrailsApi>(XAmzTargetAwsCloudTrailTrailsApi);
