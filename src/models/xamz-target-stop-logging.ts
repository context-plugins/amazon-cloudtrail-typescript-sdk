import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStopLogging = {
  CloudTrail20131101StopLogging: "CloudTrail_20131101.StopLogging",
} as const;
export type XAmzTargetStopLogging =
  | (typeof XAmzTargetStopLogging)[keyof typeof XAmzTargetStopLogging]
  | (string & {});

export const xAmzTargetStopLoggingSchema: EnumSchema<XAmzTargetStopLogging> =
  s.enumOf<XAmzTargetStopLogging>(XAmzTargetStopLogging);
