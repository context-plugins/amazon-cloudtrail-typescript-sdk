import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the dashboard. */
export const StatusGetDashboardResponse = {
  Creating: "CREATING",
  Created: "CREATED",
  Updating: "UPDATING",
  Updated: "UPDATED",
  Deleting: "DELETING",
} as const;
export type StatusGetDashboardResponse =
  | (typeof StatusGetDashboardResponse)[keyof typeof StatusGetDashboardResponse]
  | (string & {});

export const statusGetDashboardResponseSchema: EnumSchema<StatusGetDashboardResponse> =
  s.enumOf<StatusGetDashboardResponse>(StatusGetDashboardResponse);
