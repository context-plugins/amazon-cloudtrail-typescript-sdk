import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListTags = {
  CloudTrail20131101ListTags: "CloudTrail_20131101.ListTags",
} as const;
export type XAmzTargetListTags = (typeof XAmzTargetListTags)[keyof typeof XAmzTargetListTags] | (string & {});

export const xAmzTargetListTagsSchema: EnumSchema<XAmzTargetListTags> =
  s.enumOf<XAmzTargetListTags>(XAmzTargetListTags);
