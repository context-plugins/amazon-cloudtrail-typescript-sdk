import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartDashboardRefreshRequest = {
  /** The name or ARN of the dashboard. */
  dashboardId: string;
  /**
   * The query parameter values for the dashboard For custom dashboards, the following query
   * parameters are valid: $StartTime$, $EndTime$, and $Period$. For managed dashboards, the
   * following query parameters are valid: $StartTime$, $EndTime$, $Period$, and $EventDataStoreId$.
   * The $EventDataStoreId$ query parameter is required.
   */
  queryParameterValues?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startDashboardRefreshRequestSchema: Schema<StartDashboardRefreshRequest> =
  s.object<StartDashboardRefreshRequest>(
    {
      dashboardId: s.string(),
      queryParameterValues: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        dashboardId: "DashboardId",
        queryParameterValues: "QueryParameterValues",
      },
    },
    { additionalProperties: s.json() },
  );
