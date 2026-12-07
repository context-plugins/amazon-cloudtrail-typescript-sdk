import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The dashboard type. */
export const TypeAwsCloudTrailDashboardApi = {
  Managed: "MANAGED",
  Custom: "CUSTOM",
} as const;
export type TypeAwsCloudTrailDashboardApi =
  | (typeof TypeAwsCloudTrailDashboardApi)[keyof typeof TypeAwsCloudTrailDashboardApi]
  | (string & {});

export const typeAwsCloudTrailDashboardApiSchema: EnumSchema<TypeAwsCloudTrailDashboardApi> =
  s.enumOf<TypeAwsCloudTrailDashboardApi>(TypeAwsCloudTrailDashboardApi);
