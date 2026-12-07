import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The federation status. */
export const FederationStatusAwsCloudTrailOperationsApi = {
  Enabling: "ENABLING",
  Enabled: "ENABLED",
  Disabling: "DISABLING",
  Disabled: "DISABLED",
} as const;
export type FederationStatusAwsCloudTrailOperationsApi =
  | (typeof FederationStatusAwsCloudTrailOperationsApi)[keyof typeof FederationStatusAwsCloudTrailOperationsApi]
  | (string & {});

export const federationStatusAwsCloudTrailOperationsApiSchema: EnumSchema<FederationStatusAwsCloudTrailOperationsApi> =
  s.enumOf<FederationStatusAwsCloudTrailOperationsApi>(FederationStatusAwsCloudTrailOperationsApi);
