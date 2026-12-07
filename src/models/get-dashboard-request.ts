import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetDashboardRequest = {
  /** The name or ARN for the dashboard. */
  dashboardId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDashboardRequestSchema: Schema<GetDashboardRequest> = s.object<GetDashboardRequest>(
  {
    dashboardId: s.string(),
    _keysMap: {
      dashboardId: "DashboardId",
    },
  },
  { additionalProperties: s.json() },
);
