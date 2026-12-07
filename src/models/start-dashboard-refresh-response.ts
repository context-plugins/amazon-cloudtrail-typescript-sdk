import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartDashboardRefreshResponse = {
  /** The refresh ID for the dashboard. */
  refreshId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startDashboardRefreshResponseSchema: Schema<StartDashboardRefreshResponse> =
  s.object<StartDashboardRefreshResponse>(
    {
      refreshId: s.optional(s.string()),
      _keysMap: {
        refreshId: "RefreshId",
      },
    },
    { additionalProperties: s.json() },
  );
