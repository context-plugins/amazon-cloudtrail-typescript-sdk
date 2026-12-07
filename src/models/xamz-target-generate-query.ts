import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGenerateQuery = {
  CloudTrail20131101GenerateQuery: "CloudTrail_20131101.GenerateQuery",
} as const;
export type XAmzTargetGenerateQuery =
  | (typeof XAmzTargetGenerateQuery)[keyof typeof XAmzTargetGenerateQuery]
  | (string & {});

export const xAmzTargetGenerateQuerySchema: EnumSchema<XAmzTargetGenerateQuery> =
  s.enumOf<XAmzTargetGenerateQuery>(XAmzTargetGenerateQuery);
