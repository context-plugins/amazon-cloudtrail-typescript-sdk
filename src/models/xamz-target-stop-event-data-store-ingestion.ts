import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStopEventDataStoreIngestion = {
  CloudTrail20131101StopEventDataStoreIngestion: "CloudTrail_20131101.StopEventDataStoreIngestion",
} as const;
export type XAmzTargetStopEventDataStoreIngestion =
  | (typeof XAmzTargetStopEventDataStoreIngestion)[keyof typeof XAmzTargetStopEventDataStoreIngestion]
  | (string & {});

export const xAmzTargetStopEventDataStoreIngestionSchema: EnumSchema<XAmzTargetStopEventDataStoreIngestion> =
  s.enumOf<XAmzTargetStopEventDataStoreIngestion>(XAmzTargetStopEventDataStoreIngestion);
