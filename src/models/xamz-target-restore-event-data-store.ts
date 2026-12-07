import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRestoreEventDataStore = {
  CloudTrail20131101RestoreEventDataStore: "CloudTrail_20131101.RestoreEventDataStore",
} as const;
export type XAmzTargetRestoreEventDataStore =
  | (typeof XAmzTargetRestoreEventDataStore)[keyof typeof XAmzTargetRestoreEventDataStore]
  | (string & {});

export const xAmzTargetRestoreEventDataStoreSchema: EnumSchema<XAmzTargetRestoreEventDataStore> =
  s.enumOf<XAmzTargetRestoreEventDataStore>(XAmzTargetRestoreEventDataStore);
