import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteChannel = {
  CloudTrail20131101DeleteChannel: "CloudTrail_20131101.DeleteChannel",
} as const;
export type XAmzTargetDeleteChannel =
  | (typeof XAmzTargetDeleteChannel)[keyof typeof XAmzTargetDeleteChannel]
  | (string & {});

export const xAmzTargetDeleteChannelSchema: EnumSchema<XAmzTargetDeleteChannel> =
  s.enumOf<XAmzTargetDeleteChannel>(XAmzTargetDeleteChannel);
