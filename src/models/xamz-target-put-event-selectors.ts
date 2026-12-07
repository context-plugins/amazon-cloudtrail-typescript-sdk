import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutEventSelectors = {
  CloudTrail20131101PutEventSelectors: "CloudTrail_20131101.PutEventSelectors",
} as const;
export type XAmzTargetPutEventSelectors =
  | (typeof XAmzTargetPutEventSelectors)[keyof typeof XAmzTargetPutEventSelectors]
  | (string & {});

export const xAmzTargetPutEventSelectorsSchema: EnumSchema<XAmzTargetPutEventSelectors> =
  s.enumOf<XAmzTargetPutEventSelectors>(XAmzTargetPutEventSelectors);
