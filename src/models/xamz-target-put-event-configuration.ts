import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutEventConfiguration = {
  CloudTrail20131101PutEventConfiguration: "CloudTrail_20131101.PutEventConfiguration",
} as const;
export type XAmzTargetPutEventConfiguration =
  | (typeof XAmzTargetPutEventConfiguration)[keyof typeof XAmzTargetPutEventConfiguration]
  | (string & {});

export const xAmzTargetPutEventConfigurationSchema: EnumSchema<XAmzTargetPutEventConfiguration> =
  s.enumOf<XAmzTargetPutEventConfiguration>(XAmzTargetPutEventConfiguration);
