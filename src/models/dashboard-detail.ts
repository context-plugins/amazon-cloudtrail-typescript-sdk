import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeVariantTmprsnSchema, type TypeVariantTmprsn } from "./type-variant-tmprsn.js";

export type DashboardDetail = {
  /** The ARN for the dashboard. */
  dashboardArn?: string;
  /** The type of dashboard. */
  type?: TypeVariantTmprsn;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dashboardDetailSchema: Schema<DashboardDetail> = s.object<DashboardDetail>(
  {
    dashboardArn: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeVariantTmprsnSchema)),
    _keysMap: {
      dashboardArn: "DashboardArn",
      type: "Type",
    },
  },
  { additionalProperties: s.json() },
);
