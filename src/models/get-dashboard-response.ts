import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { refreshScheduleSchema, type RefreshSchedule } from "./refresh-schedule.js";
import {
  statusGetDashboardResponseSchema,
  type StatusGetDashboardResponse,
} from "./status-get-dashboard-response.js";
import { typeVariantTmprsnSchema, type TypeVariantTmprsn } from "./type-variant-tmprsn.js";
import { widgetSchema, type Widget } from "./widget.js";

export type GetDashboardResponse = {
  /** The ARN for the dashboard. */
  dashboardArn?: string;
  /** The type of dashboard. */
  type?: TypeVariantTmprsn;
  /** The status of the dashboard. */
  status?: StatusGetDashboardResponse;
  /** An array of widgets for the dashboard. */
  widgets?: Widget[];
  refreshSchedule?: RefreshSchedule;
  /** The timestamp that shows when the dashboard was created. */
  createdTimestamp?: Date;
  /** The timestamp that shows when the dashboard was last updated. */
  updatedTimestamp?: Date;
  /** The ID of the last dashboard refresh. */
  lastRefreshId?: string;
  /** Provides information about failures for the last scheduled refresh. */
  lastRefreshFailureReason?: string;
  /** Indicates whether termination protection is enabled for the dashboard. */
  terminationProtectionEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDashboardResponseSchema: Schema<GetDashboardResponse> = s.object<GetDashboardResponse>(
  {
    dashboardArn: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeVariantTmprsnSchema)),
    status: s.optional(s.lazy(() => statusGetDashboardResponseSchema)),
    widgets: s.optional(s.array(s.lazy(() => widgetSchema))),
    refreshSchedule: s.optional(s.lazy(() => refreshScheduleSchema)),
    createdTimestamp: s.optional(s.dateTime()),
    updatedTimestamp: s.optional(s.dateTime()),
    lastRefreshId: s.optional(s.string()),
    lastRefreshFailureReason: s.optional(s.string()),
    terminationProtectionEnabled: s.optional(s.boolean()),
    _keysMap: {
      dashboardArn: "DashboardArn",
      type: "Type",
      status: "Status",
      widgets: "Widgets",
      refreshSchedule: "RefreshSchedule",
      createdTimestamp: "CreatedTimestamp",
      updatedTimestamp: "UpdatedTimestamp",
      lastRefreshId: "LastRefreshId",
      lastRefreshFailureReason: "LastRefreshFailureReason",
      terminationProtectionEnabled: "TerminationProtectionEnabled",
    },
  },
  { additionalProperties: s.json() },
);
