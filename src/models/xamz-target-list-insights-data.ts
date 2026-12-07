import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListInsightsData = {
  CloudTrail20131101ListInsightsData: "CloudTrail_20131101.ListInsightsData",
} as const;
export type XAmzTargetListInsightsData =
  | (typeof XAmzTargetListInsightsData)[keyof typeof XAmzTargetListInsightsData]
  | (string & {});

export const xAmzTargetListInsightsDataSchema: EnumSchema<XAmzTargetListInsightsData> =
  s.enumOf<XAmzTargetListInsightsData>(XAmzTargetListInsightsData);
