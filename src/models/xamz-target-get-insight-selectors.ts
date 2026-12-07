import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetInsightSelectors = {
  CloudTrail20131101GetInsightSelectors: "CloudTrail_20131101.GetInsightSelectors",
} as const;
export type XAmzTargetGetInsightSelectors =
  | (typeof XAmzTargetGetInsightSelectors)[keyof typeof XAmzTargetGetInsightSelectors]
  | (string & {});

export const xAmzTargetGetInsightSelectorsSchema: EnumSchema<XAmzTargetGetInsightSelectors> =
  s.enumOf<XAmzTargetGetInsightSelectors>(XAmzTargetGetInsightSelectors);
