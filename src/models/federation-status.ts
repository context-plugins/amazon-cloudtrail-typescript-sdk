import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates the Lake query federation status. The status is ENABLED if Lake query federation is
 * enabled, or DISABLED if Lake query federation is disabled. You cannot delete an event data store
 * if the FederationStatus is ENABLED.
 */
export const FederationStatus = {
  Enabling: "ENABLING",
  Enabled: "ENABLED",
  Disabling: "DISABLING",
  Disabled: "DISABLED",
} as const;
export type FederationStatus = (typeof FederationStatus)[keyof typeof FederationStatus] | (string & {});

export const federationStatusSchema: EnumSchema<FederationStatus> =
  s.enumOf<FederationStatus>(FederationStatus);
