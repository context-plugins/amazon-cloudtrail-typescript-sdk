import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartLogging = {
  CloudTrail20131101StartLogging: "CloudTrail_20131101.StartLogging",
} as const;
export type XAmzTargetStartLogging =
  | (typeof XAmzTargetStartLogging)[keyof typeof XAmzTargetStartLogging]
  | (string & {});

export const xAmzTargetStartLoggingSchema: EnumSchema<XAmzTargetStartLogging> =
  s.enumOf<XAmzTargetStartLogging>(XAmzTargetStartLogging);
