import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateEventDataStore = {
  CloudTrail20131101UpdateEventDataStore: "CloudTrail_20131101.UpdateEventDataStore",
} as const;
export type XAmzTargetUpdateEventDataStore =
  | (typeof XAmzTargetUpdateEventDataStore)[keyof typeof XAmzTargetUpdateEventDataStore]
  | (string & {});

export const xAmzTargetUpdateEventDataStoreSchema: EnumSchema<XAmzTargetUpdateEventDataStore> =
  s.enumOf<XAmzTargetUpdateEventDataStore>(XAmzTargetUpdateEventDataStore);
