import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetEventSelectors = {
  CloudTrail20131101GetEventSelectors: "CloudTrail_20131101.GetEventSelectors",
} as const;
export type XAmzTargetGetEventSelectors =
  | (typeof XAmzTargetGetEventSelectors)[keyof typeof XAmzTargetGetEventSelectors]
  | (string & {});

export const xAmzTargetGetEventSelectorsSchema: EnumSchema<XAmzTargetGetEventSelectors> =
  s.enumOf<XAmzTargetGetEventSelectors>(XAmzTargetGetEventSelectors);
