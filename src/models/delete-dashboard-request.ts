import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteDashboardRequest = {
  /** The name or ARN for the dashboard. */
  dashboardId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDashboardRequestSchema: Schema<DeleteDashboardRequest> = s.object<DeleteDashboardRequest>(
  {
    dashboardId: s.string(),
    _keysMap: {
      dashboardId: "DashboardId",
    },
  },
  { additionalProperties: s.json() },
);
