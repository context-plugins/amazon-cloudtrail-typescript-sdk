import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { refreshScheduleSchema, type RefreshSchedule } from "./refresh-schedule.js";
import { requestWidgetSchema, type RequestWidget } from "./request-widget.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateDashboardRequest = {
  /**
   * The name of the dashboard. The name must be unique to your account. To create the Highlights
   * dashboard, the name must be AWSCloudTrail-Highlights.
   */
  name: string;
  refreshSchedule?: RefreshSchedule;
  tagsList?: Tag[];
  /**
   * Specifies whether termination protection is enabled for the dashboard. If termination
   * protection is enabled, you cannot delete the dashboard until termination protection is
   * disabled.
   */
  terminationProtectionEnabled?: boolean;
  /**
   * An array of widgets for a custom dashboard. A custom dashboard can have a maximum of ten
   * widgets. You do not need to specify widgets for the Highlights dashboard.
   */
  widgets?: RequestWidget[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDashboardRequestSchema: Schema<CreateDashboardRequest> = s.object<CreateDashboardRequest>(
  {
    name: s.string(),
    refreshSchedule: s.optional(s.lazy(() => refreshScheduleSchema)),
    tagsList: s.optional(s.array(s.lazy(() => tagSchema))),
    terminationProtectionEnabled: s.optional(s.boolean()),
    widgets: s.optional(s.array(s.lazy(() => requestWidgetSchema))),
    _keysMap: {
      name: "Name",
      refreshSchedule: "RefreshSchedule",
      tagsList: "TagsList",
      terminationProtectionEnabled: "TerminationProtectionEnabled",
      widgets: "Widgets",
    },
  },
  { additionalProperties: s.json() },
);
