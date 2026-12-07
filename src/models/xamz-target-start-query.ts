import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartQuery = {
  CloudTrail20131101StartQuery: "CloudTrail_20131101.StartQuery",
} as const;
export type XAmzTargetStartQuery =
  | (typeof XAmzTargetStartQuery)[keyof typeof XAmzTargetStartQuery]
  | (string & {});

export const xAmzTargetStartQuerySchema: EnumSchema<XAmzTargetStartQuery> =
  s.enumOf<XAmzTargetStartQuery>(XAmzTargetStartQuery);
