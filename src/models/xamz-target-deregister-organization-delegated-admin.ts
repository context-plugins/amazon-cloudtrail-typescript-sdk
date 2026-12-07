import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeregisterOrganizationDelegatedAdmin = {
  CloudTrail20131101DeregisterOrganizationDelegatedAdmin:
    "CloudTrail_20131101.DeregisterOrganizationDelegatedAdmin",
} as const;
export type XAmzTargetDeregisterOrganizationDelegatedAdmin =
  | (typeof XAmzTargetDeregisterOrganizationDelegatedAdmin)[keyof typeof XAmzTargetDeregisterOrganizationDelegatedAdmin]
  | (string & {});

export const xAmzTargetDeregisterOrganizationDelegatedAdminSchema: EnumSchema<XAmzTargetDeregisterOrganizationDelegatedAdmin> =
  s.enumOf<XAmzTargetDeregisterOrganizationDelegatedAdmin>(XAmzTargetDeregisterOrganizationDelegatedAdmin);
