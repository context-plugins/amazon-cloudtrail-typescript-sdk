import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsCloudTrailEventDataStoresApi = {
  CloudTrail20131101CreateEventDataStore: "CloudTrail_20131101.CreateEventDataStore",
} as const;
export type XAmzTargetAwsCloudTrailEventDataStoresApi =
  | (typeof XAmzTargetAwsCloudTrailEventDataStoresApi)[keyof typeof XAmzTargetAwsCloudTrailEventDataStoresApi]
  | (string & {});

export const xAmzTargetAwsCloudTrailEventDataStoresApiSchema: EnumSchema<XAmzTargetAwsCloudTrailEventDataStoresApi> =
  s.enumOf<XAmzTargetAwsCloudTrailEventDataStoresApi>(XAmzTargetAwsCloudTrailEventDataStoresApi);
