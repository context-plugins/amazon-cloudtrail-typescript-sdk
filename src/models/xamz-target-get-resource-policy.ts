import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetResourcePolicy = {
  CloudTrail20131101GetResourcePolicy: "CloudTrail_20131101.GetResourcePolicy",
} as const;
export type XAmzTargetGetResourcePolicy =
  | (typeof XAmzTargetGetResourcePolicy)[keyof typeof XAmzTargetGetResourcePolicy]
  | (string & {});

export const xAmzTargetGetResourcePolicySchema: EnumSchema<XAmzTargetGetResourcePolicy> =
  s.enumOf<XAmzTargetGetResourcePolicy>(XAmzTargetGetResourcePolicy);
