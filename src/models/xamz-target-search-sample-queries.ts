import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetSearchSampleQueries = {
  CloudTrail20131101SearchSampleQueries: "CloudTrail_20131101.SearchSampleQueries",
} as const;
export type XAmzTargetSearchSampleQueries =
  | (typeof XAmzTargetSearchSampleQueries)[keyof typeof XAmzTargetSearchSampleQueries]
  | (string & {});

export const xAmzTargetSearchSampleQueriesSchema: EnumSchema<XAmzTargetSearchSampleQueries> =
  s.enumOf<XAmzTargetSearchSampleQueries>(XAmzTargetSearchSampleQueries);
