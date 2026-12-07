import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListInsightsMetricData = {
  CloudTrail20131101ListInsightsMetricData: "CloudTrail_20131101.ListInsightsMetricData",
} as const;
export type XAmzTargetListInsightsMetricData =
  | (typeof XAmzTargetListInsightsMetricData)[keyof typeof XAmzTargetListInsightsMetricData]
  | (string & {});

export const xAmzTargetListInsightsMetricDataSchema: EnumSchema<XAmzTargetListInsightsMetricData> =
  s.enumOf<XAmzTargetListInsightsMetricData>(XAmzTargetListInsightsMetricData);
