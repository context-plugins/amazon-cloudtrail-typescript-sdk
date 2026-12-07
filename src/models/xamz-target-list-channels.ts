import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListChannels = {
  CloudTrail20131101ListChannels: "CloudTrail_20131101.ListChannels",
} as const;
export type XAmzTargetListChannels =
  | (typeof XAmzTargetListChannels)[keyof typeof XAmzTargetListChannels]
  | (string & {});

export const xAmzTargetListChannelsSchema: EnumSchema<XAmzTargetListChannels> =
  s.enumOf<XAmzTargetListChannels>(XAmzTargetListChannels);
