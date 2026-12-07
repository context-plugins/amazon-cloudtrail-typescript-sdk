import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListImportFailures = {
  CloudTrail20131101ListImportFailures: "CloudTrail_20131101.ListImportFailures",
} as const;
export type XAmzTargetListImportFailures =
  | (typeof XAmzTargetListImportFailures)[keyof typeof XAmzTargetListImportFailures]
  | (string & {});

export const xAmzTargetListImportFailuresSchema: EnumSchema<XAmzTargetListImportFailures> =
  s.enumOf<XAmzTargetListImportFailures>(XAmzTargetListImportFailures);
