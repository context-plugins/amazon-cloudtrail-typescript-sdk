import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetTrailStatus = {
  CloudTrail20131101GetTrailStatus: "CloudTrail_20131101.GetTrailStatus",
} as const;
export type XAmzTargetGetTrailStatus =
  | (typeof XAmzTargetGetTrailStatus)[keyof typeof XAmzTargetGetTrailStatus]
  | (string & {});

export const xAmzTargetGetTrailStatusSchema: EnumSchema<XAmzTargetGetTrailStatus> =
  s.enumOf<XAmzTargetGetTrailStatus>(XAmzTargetGetTrailStatus);
