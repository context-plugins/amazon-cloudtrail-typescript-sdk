import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteTrail = {
  CloudTrail20131101DeleteTrail: "CloudTrail_20131101.DeleteTrail",
} as const;
export type XAmzTargetDeleteTrail =
  | (typeof XAmzTargetDeleteTrail)[keyof typeof XAmzTargetDeleteTrail]
  | (string & {});

export const xAmzTargetDeleteTrailSchema: EnumSchema<XAmzTargetDeleteTrail> =
  s.enumOf<XAmzTargetDeleteTrail>(XAmzTargetDeleteTrail);
