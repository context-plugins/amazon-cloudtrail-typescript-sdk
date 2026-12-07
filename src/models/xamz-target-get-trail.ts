import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetTrail = {
  CloudTrail20131101GetTrail: "CloudTrail_20131101.GetTrail",
} as const;
export type XAmzTargetGetTrail = (typeof XAmzTargetGetTrail)[keyof typeof XAmzTargetGetTrail] | (string & {});

export const xAmzTargetGetTrailSchema: EnumSchema<XAmzTargetGetTrail> =
  s.enumOf<XAmzTargetGetTrail>(XAmzTargetGetTrail);
