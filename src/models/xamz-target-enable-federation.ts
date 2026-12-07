import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetEnableFederation = {
  CloudTrail20131101EnableFederation: "CloudTrail_20131101.EnableFederation",
} as const;
export type XAmzTargetEnableFederation =
  | (typeof XAmzTargetEnableFederation)[keyof typeof XAmzTargetEnableFederation]
  | (string & {});

export const xAmzTargetEnableFederationSchema: EnumSchema<XAmzTargetEnableFederation> =
  s.enumOf<XAmzTargetEnableFederation>(XAmzTargetEnableFederation);
