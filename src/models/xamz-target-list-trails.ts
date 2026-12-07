import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListTrails = {
  CloudTrail20131101ListTrails: "CloudTrail_20131101.ListTrails",
} as const;
export type XAmzTargetListTrails =
  | (typeof XAmzTargetListTrails)[keyof typeof XAmzTargetListTrails]
  | (string & {});

export const xAmzTargetListTrailsSchema: EnumSchema<XAmzTargetListTrails> =
  s.enumOf<XAmzTargetListTrails>(XAmzTargetListTrails);
