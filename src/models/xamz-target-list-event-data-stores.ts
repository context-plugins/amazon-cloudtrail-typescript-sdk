import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListEventDataStores = {
  CloudTrail20131101ListEventDataStores: "CloudTrail_20131101.ListEventDataStores",
} as const;
export type XAmzTargetListEventDataStores =
  | (typeof XAmzTargetListEventDataStores)[keyof typeof XAmzTargetListEventDataStores]
  | (string & {});

export const xAmzTargetListEventDataStoresSchema: EnumSchema<XAmzTargetListEventDataStores> =
  s.enumOf<XAmzTargetListEventDataStores>(XAmzTargetListEventDataStores);
