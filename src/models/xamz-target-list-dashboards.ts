import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListDashboards = {
  CloudTrail20131101ListDashboards: "CloudTrail_20131101.ListDashboards",
} as const;
export type XAmzTargetListDashboards =
  | (typeof XAmzTargetListDashboards)[keyof typeof XAmzTargetListDashboards]
  | (string & {});

export const xAmzTargetListDashboardsSchema: EnumSchema<XAmzTargetListDashboards> =
  s.enumOf<XAmzTargetListDashboards>(XAmzTargetListDashboards);
