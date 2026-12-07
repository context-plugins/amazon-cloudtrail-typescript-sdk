import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartDashboardRefresh = {
  CloudTrail20131101StartDashboardRefresh: "CloudTrail_20131101.StartDashboardRefresh",
} as const;
export type XAmzTargetStartDashboardRefresh =
  | (typeof XAmzTargetStartDashboardRefresh)[keyof typeof XAmzTargetStartDashboardRefresh]
  | (string & {});

export const xAmzTargetStartDashboardRefreshSchema: EnumSchema<XAmzTargetStartDashboardRefresh> =
  s.enumOf<XAmzTargetStartDashboardRefresh>(XAmzTargetStartDashboardRefresh);
