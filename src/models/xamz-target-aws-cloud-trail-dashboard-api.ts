import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsCloudTrailDashboardApi = {
  CloudTrail20131101CreateDashboard: "CloudTrail_20131101.CreateDashboard",
} as const;
export type XAmzTargetAwsCloudTrailDashboardApi =
  | (typeof XAmzTargetAwsCloudTrailDashboardApi)[keyof typeof XAmzTargetAwsCloudTrailDashboardApi]
  | (string & {});

export const xAmzTargetAwsCloudTrailDashboardApiSchema: EnumSchema<XAmzTargetAwsCloudTrailDashboardApi> =
  s.enumOf<XAmzTargetAwsCloudTrailDashboardApi>(XAmzTargetAwsCloudTrailDashboardApi);
