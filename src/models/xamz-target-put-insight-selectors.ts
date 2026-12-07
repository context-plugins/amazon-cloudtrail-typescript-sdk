import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutInsightSelectors = {
  CloudTrail20131101PutInsightSelectors: "CloudTrail_20131101.PutInsightSelectors",
} as const;
export type XAmzTargetPutInsightSelectors =
  | (typeof XAmzTargetPutInsightSelectors)[keyof typeof XAmzTargetPutInsightSelectors]
  | (string & {});

export const xAmzTargetPutInsightSelectorsSchema: EnumSchema<XAmzTargetPutInsightSelectors> =
  s.enumOf<XAmzTargetPutInsightSelectors>(XAmzTargetPutInsightSelectors);
