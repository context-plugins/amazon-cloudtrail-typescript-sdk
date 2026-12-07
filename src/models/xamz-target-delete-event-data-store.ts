import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteEventDataStore = {
  CloudTrail20131101DeleteEventDataStore: "CloudTrail_20131101.DeleteEventDataStore",
} as const;
export type XAmzTargetDeleteEventDataStore =
  | (typeof XAmzTargetDeleteEventDataStore)[keyof typeof XAmzTargetDeleteEventDataStore]
  | (string & {});

export const xAmzTargetDeleteEventDataStoreSchema: EnumSchema<XAmzTargetDeleteEventDataStore> =
  s.enumOf<XAmzTargetDeleteEventDataStore>(XAmzTargetDeleteEventDataStore);
