import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { refreshScheduleSchema, type RefreshSchedule } from "./refresh-schedule.js";
import { typeVariantTmprsnSchema, type TypeVariantTmprsn } from "./type-variant-tmprsn.js";
import { widgetSchema, type Widget } from "./widget.js";

export type UpdateDashboardResponse = {
  /** The ARN for the dashboard. */
  dashboardArn?: string;
  /** The name for the dashboard. */
  name?: string;
  /** The type of dashboard. */
  type?: TypeVariantTmprsn;
  /** An array of widgets for the dashboard. */
  widgets?: Widget[];
  refreshSchedule?: RefreshSchedule;
  /** Indicates whether termination protection is enabled for the dashboard. */
  terminationProtectionEnabled?: boolean;
  /** The timestamp that shows when the dashboard was created. */
  createdTimestamp?: Date;
  /** The timestamp that shows when the dashboard was updated. */
  updatedTimestamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateDashboardResponseSchema: Schema<UpdateDashboardResponse> =
  s.object<UpdateDashboardResponse>(
    {
      dashboardArn: s.optional(s.string()),
      name: s.optional(s.string()),
      type: s.optional(s.lazy(() => typeVariantTmprsnSchema)),
      widgets: s.optional(s.array(s.lazy(() => widgetSchema))),
      refreshSchedule: s.optional(s.lazy(() => refreshScheduleSchema)),
      terminationProtectionEnabled: s.optional(s.boolean()),
      createdTimestamp: s.optional(s.dateTime()),
      updatedTimestamp: s.optional(s.dateTime()),
      _keysMap: {
        dashboardArn: "DashboardArn",
        name: "Name",
        type: "Type",
        widgets: "Widgets",
        refreshSchedule: "RefreshSchedule",
        terminationProtectionEnabled: "TerminationProtectionEnabled",
        createdTimestamp: "CreatedTimestamp",
        updatedTimestamp: "UpdatedTimestamp",
      },
    },
    { additionalProperties: s.json() },
  );
