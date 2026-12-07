import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartEventDataStoreIngestion = {
  CloudTrail20131101StartEventDataStoreIngestion: "CloudTrail_20131101.StartEventDataStoreIngestion",
} as const;
export type XAmzTargetStartEventDataStoreIngestion =
  | (typeof XAmzTargetStartEventDataStoreIngestion)[keyof typeof XAmzTargetStartEventDataStoreIngestion]
  | (string & {});

export const xAmzTargetStartEventDataStoreIngestionSchema: EnumSchema<XAmzTargetStartEventDataStoreIngestion> =
  s.enumOf<XAmzTargetStartEventDataStoreIngestion>(XAmzTargetStartEventDataStoreIngestion);
