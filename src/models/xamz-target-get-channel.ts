import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetChannel = {
  CloudTrail20131101GetChannel: "CloudTrail_20131101.GetChannel",
} as const;
export type XAmzTargetGetChannel =
  | (typeof XAmzTargetGetChannel)[keyof typeof XAmzTargetGetChannel]
  | (string & {});

export const xAmzTargetGetChannelSchema: EnumSchema<XAmzTargetGetChannel> =
  s.enumOf<XAmzTargetGetChannel>(XAmzTargetGetChannel);
