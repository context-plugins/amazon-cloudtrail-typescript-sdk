import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeQuery = {
  CloudTrail20131101DescribeQuery: "CloudTrail_20131101.DescribeQuery",
} as const;
export type XAmzTargetDescribeQuery =
  | (typeof XAmzTargetDescribeQuery)[keyof typeof XAmzTargetDescribeQuery]
  | (string & {});

export const xAmzTargetDescribeQuerySchema: EnumSchema<XAmzTargetDescribeQuery> =
  s.enumOf<XAmzTargetDescribeQuery>(XAmzTargetDescribeQuery);
