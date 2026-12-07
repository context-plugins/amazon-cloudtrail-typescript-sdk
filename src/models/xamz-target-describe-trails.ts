import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeTrails = {
  CloudTrail20131101DescribeTrails: "CloudTrail_20131101.DescribeTrails",
} as const;
export type XAmzTargetDescribeTrails =
  | (typeof XAmzTargetDescribeTrails)[keyof typeof XAmzTargetDescribeTrails]
  | (string & {});

export const xAmzTargetDescribeTrailsSchema: EnumSchema<XAmzTargetDescribeTrails> =
  s.enumOf<XAmzTargetDescribeTrails>(XAmzTargetDescribeTrails);
