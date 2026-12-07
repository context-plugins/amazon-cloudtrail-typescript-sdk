import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateTrail = {
  CloudTrail20131101UpdateTrail: "CloudTrail_20131101.UpdateTrail",
} as const;
export type XAmzTargetUpdateTrail =
  | (typeof XAmzTargetUpdateTrail)[keyof typeof XAmzTargetUpdateTrail]
  | (string & {});

export const xAmzTargetUpdateTrailSchema: EnumSchema<XAmzTargetUpdateTrail> =
  s.enumOf<XAmzTargetUpdateTrail>(XAmzTargetUpdateTrail);
