import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateDashboard = {
  CloudTrail20131101UpdateDashboard: "CloudTrail_20131101.UpdateDashboard",
} as const;
export type XAmzTargetUpdateDashboard =
  | (typeof XAmzTargetUpdateDashboard)[keyof typeof XAmzTargetUpdateDashboard]
  | (string & {});

export const xAmzTargetUpdateDashboardSchema: EnumSchema<XAmzTargetUpdateDashboard> =
  s.enumOf<XAmzTargetUpdateDashboard>(XAmzTargetUpdateDashboard);
