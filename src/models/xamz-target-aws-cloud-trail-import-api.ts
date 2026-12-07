import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsCloudTrailImportApi = {
  CloudTrail20131101GetImport: "CloudTrail_20131101.GetImport",
} as const;
export type XAmzTargetAwsCloudTrailImportApi =
  | (typeof XAmzTargetAwsCloudTrailImportApi)[keyof typeof XAmzTargetAwsCloudTrailImportApi]
  | (string & {});

export const xAmzTargetAwsCloudTrailImportApiSchema: EnumSchema<XAmzTargetAwsCloudTrailImportApi> =
  s.enumOf<XAmzTargetAwsCloudTrailImportApi>(XAmzTargetAwsCloudTrailImportApi);
