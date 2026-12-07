import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dashboardDetailSchema, type DashboardDetail } from "./dashboard-detail.js";

export type ListDashboardsResponse = {
  /**
   * Contains information about dashboards in the account, in the current Region that match the
   * applied filters.
   */
  dashboards?: DashboardDetail[];
  /** A token you can use to get the next page of dashboard results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDashboardsResponseSchema: Schema<ListDashboardsResponse> = s.object<ListDashboardsResponse>(
  {
    dashboards: s.optional(s.array(s.lazy(() => dashboardDetailSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      dashboards: "Dashboards",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
