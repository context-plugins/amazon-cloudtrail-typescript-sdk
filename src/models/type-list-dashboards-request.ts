import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specify a dashboard type to filter on: CUSTOM or MANAGED. */
export const TypeListDashboardsRequest = {
  Managed: "MANAGED",
  Custom: "CUSTOM",
} as const;
export type TypeListDashboardsRequest =
  | (typeof TypeListDashboardsRequest)[keyof typeof TypeListDashboardsRequest]
  | (string & {});

export const typeListDashboardsRequestSchema: EnumSchema<TypeListDashboardsRequest> =
  s.enumOf<TypeListDashboardsRequest>(TypeListDashboardsRequest);
