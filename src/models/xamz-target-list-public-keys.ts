import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListPublicKeys = {
  CloudTrail20131101ListPublicKeys: "CloudTrail_20131101.ListPublicKeys",
} as const;
export type XAmzTargetListPublicKeys =
  | (typeof XAmzTargetListPublicKeys)[keyof typeof XAmzTargetListPublicKeys]
  | (string & {});

export const xAmzTargetListPublicKeysSchema: EnumSchema<XAmzTargetListPublicKeys> =
  s.enumOf<XAmzTargetListPublicKeys>(XAmzTargetListPublicKeys);
