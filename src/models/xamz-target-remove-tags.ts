import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRemoveTags = {
  CloudTrail20131101RemoveTags: "CloudTrail_20131101.RemoveTags",
} as const;
export type XAmzTargetRemoveTags =
  | (typeof XAmzTargetRemoveTags)[keyof typeof XAmzTargetRemoveTags]
  | (string & {});

export const xAmzTargetRemoveTagsSchema: EnumSchema<XAmzTargetRemoveTags> =
  s.enumOf<XAmzTargetRemoveTags>(XAmzTargetRemoveTags);
