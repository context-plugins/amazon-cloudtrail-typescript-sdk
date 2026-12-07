import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartImport = {
  CloudTrail20131101StartImport: "CloudTrail_20131101.StartImport",
} as const;
export type XAmzTargetStartImport =
  | (typeof XAmzTargetStartImport)[keyof typeof XAmzTargetStartImport]
  | (string & {});

export const xAmzTargetStartImportSchema: EnumSchema<XAmzTargetStartImport> =
  s.enumOf<XAmzTargetStartImport>(XAmzTargetStartImport);
