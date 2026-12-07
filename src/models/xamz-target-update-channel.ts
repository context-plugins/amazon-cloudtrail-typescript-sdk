import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateChannel = {
  CloudTrail20131101UpdateChannel: "CloudTrail_20131101.UpdateChannel",
} as const;
export type XAmzTargetUpdateChannel =
  | (typeof XAmzTargetUpdateChannel)[keyof typeof XAmzTargetUpdateChannel]
  | (string & {});

export const xAmzTargetUpdateChannelSchema: EnumSchema<XAmzTargetUpdateChannel> =
  s.enumOf<XAmzTargetUpdateChannel>(XAmzTargetUpdateChannel);
