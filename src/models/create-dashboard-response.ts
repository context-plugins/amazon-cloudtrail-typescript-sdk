import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { refreshScheduleSchema, type RefreshSchedule } from "./refresh-schedule.js";
import { tagSchema, type Tag } from "./tag.js";
import {
  typeAwsCloudTrailDashboardApiSchema,
  type TypeAwsCloudTrailDashboardApi,
} from "./type-aws-cloud-trail-dashboard-api.js";
import { widgetSchema, type Widget } from "./widget.js";

export type CreateDashboardResponse = {
  /** The ARN for the dashboard. */
  dashboardArn?: string;
  /** The name of the dashboard. */
  name?: string;
  /** The dashboard type. */
  type?: TypeAwsCloudTrailDashboardApi;
  /** An array of widgets for the dashboard. */
  widgets?: Widget[];
  tagsList?: Tag[];
  refreshSchedule?: RefreshSchedule;
  /** Indicates whether termination protection is enabled for the dashboard. */
  terminationProtectionEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDashboardResponseSchema: Schema<CreateDashboardResponse> =
  s.object<CreateDashboardResponse>(
    {
      dashboardArn: s.optional(s.string()),
      name: s.optional(s.string()),
      type: s.optional(s.lazy(() => typeAwsCloudTrailDashboardApiSchema)),
      widgets: s.optional(s.array(s.lazy(() => widgetSchema))),
      tagsList: s.optional(s.array(s.lazy(() => tagSchema))),
      refreshSchedule: s.optional(s.lazy(() => refreshScheduleSchema)),
      terminationProtectionEnabled: s.optional(s.boolean()),
      _keysMap: {
        dashboardArn: "DashboardArn",
        name: "Name",
        type: "Type",
        widgets: "Widgets",
        tagsList: "TagsList",
        refreshSchedule: "RefreshSchedule",
        terminationProtectionEnabled: "TerminationProtectionEnabled",
      },
    },
    { additionalProperties: s.json() },
  );
