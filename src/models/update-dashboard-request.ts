import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { refreshScheduleSchema, type RefreshSchedule } from "./refresh-schedule.js";
import { requestWidgetSchema, type RequestWidget } from "./request-widget.js";

export type UpdateDashboardRequest = {
  /** The name or ARN of the dashboard. */
  dashboardId: string;
  /**
   * An array of widgets for the dashboard. A custom dashboard can have a maximum of 10 widgets. To
   * add new widgets, pass in an array that includes the existing widgets along with any new
   * widgets. Run the GetDashboard operation to get the list of widgets for the dashboard. To remove
   * widgets, pass in an array that includes the existing widgets minus the widgets you want
   * removed.
   */
  widgets?: RequestWidget[];
  refreshSchedule?: RefreshSchedule;
  /**
   * Specifies whether termination protection is enabled for the dashboard. If termination
   * protection is enabled, you cannot delete the dashboard until termination protection is
   * disabled.
   */
  terminationProtectionEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateDashboardRequestSchema: Schema<UpdateDashboardRequest> = s.object<UpdateDashboardRequest>(
  {
    dashboardId: s.string(),
    widgets: s.optional(s.array(s.lazy(() => requestWidgetSchema))),
    refreshSchedule: s.optional(s.lazy(() => refreshScheduleSchema)),
    terminationProtectionEnabled: s.optional(s.boolean()),
    _keysMap: {
      dashboardId: "DashboardId",
      widgets: "Widgets",
      refreshSchedule: "RefreshSchedule",
      terminationProtectionEnabled: "TerminationProtectionEnabled",
    },
  },
  { additionalProperties: s.json() },
);
