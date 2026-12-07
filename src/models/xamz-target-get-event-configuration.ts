import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetEventConfiguration = {
  CloudTrail20131101GetEventConfiguration: "CloudTrail_20131101.GetEventConfiguration",
} as const;
export type XAmzTargetGetEventConfiguration =
  | (typeof XAmzTargetGetEventConfiguration)[keyof typeof XAmzTargetGetEventConfiguration]
  | (string & {});

export const xAmzTargetGetEventConfigurationSchema: EnumSchema<XAmzTargetGetEventConfiguration> =
  s.enumOf<XAmzTargetGetEventConfiguration>(XAmzTargetGetEventConfiguration);
