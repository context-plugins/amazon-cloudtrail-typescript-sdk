import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetEventDataStore = {
  CloudTrail20131101GetEventDataStore: "CloudTrail_20131101.GetEventDataStore",
} as const;
export type XAmzTargetGetEventDataStore =
  | (typeof XAmzTargetGetEventDataStore)[keyof typeof XAmzTargetGetEventDataStore]
  | (string & {});

export const xAmzTargetGetEventDataStoreSchema: EnumSchema<XAmzTargetGetEventDataStore> =
  s.enumOf<XAmzTargetGetEventDataStore>(XAmzTargetGetEventDataStore);
