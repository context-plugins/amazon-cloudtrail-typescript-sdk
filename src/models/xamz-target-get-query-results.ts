import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetQueryResults = {
  CloudTrail20131101GetQueryResults: "CloudTrail_20131101.GetQueryResults",
} as const;
export type XAmzTargetGetQueryResults =
  | (typeof XAmzTargetGetQueryResults)[keyof typeof XAmzTargetGetQueryResults]
  | (string & {});

export const xAmzTargetGetQueryResultsSchema: EnumSchema<XAmzTargetGetQueryResults> =
  s.enumOf<XAmzTargetGetQueryResults>(XAmzTargetGetQueryResults);
