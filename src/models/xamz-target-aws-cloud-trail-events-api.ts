import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsCloudTrailEventsApi = {
  CloudTrail20131101LookupEvents: "CloudTrail_20131101.LookupEvents",
} as const;
export type XAmzTargetAwsCloudTrailEventsApi =
  | (typeof XAmzTargetAwsCloudTrailEventsApi)[keyof typeof XAmzTargetAwsCloudTrailEventsApi]
  | (string & {});

export const xAmzTargetAwsCloudTrailEventsApiSchema: EnumSchema<XAmzTargetAwsCloudTrailEventsApi> =
  s.enumOf<XAmzTargetAwsCloudTrailEventsApi>(XAmzTargetAwsCloudTrailEventsApi);
