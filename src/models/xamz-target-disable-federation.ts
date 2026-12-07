import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDisableFederation = {
  CloudTrail20131101DisableFederation: "CloudTrail_20131101.DisableFederation",
} as const;
export type XAmzTargetDisableFederation =
  | (typeof XAmzTargetDisableFederation)[keyof typeof XAmzTargetDisableFederation]
  | (string & {});

export const xAmzTargetDisableFederationSchema: EnumSchema<XAmzTargetDisableFederation> =
  s.enumOf<XAmzTargetDisableFederation>(XAmzTargetDisableFederation);
