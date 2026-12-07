import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStopImport = {
  CloudTrail20131101StopImport: "CloudTrail_20131101.StopImport",
} as const;
export type XAmzTargetStopImport =
  | (typeof XAmzTargetStopImport)[keyof typeof XAmzTargetStopImport]
  | (string & {});

export const xAmzTargetStopImportSchema: EnumSchema<XAmzTargetStopImport> =
  s.enumOf<XAmzTargetStopImport>(XAmzTargetStopImport);
