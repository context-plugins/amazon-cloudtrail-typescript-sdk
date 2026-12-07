import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListQueries = {
  CloudTrail20131101ListQueries: "CloudTrail_20131101.ListQueries",
} as const;
export type XAmzTargetListQueries =
  | (typeof XAmzTargetListQueries)[keyof typeof XAmzTargetListQueries]
  | (string & {});

export const xAmzTargetListQueriesSchema: EnumSchema<XAmzTargetListQueries> =
  s.enumOf<XAmzTargetListQueries>(XAmzTargetListQueries);
