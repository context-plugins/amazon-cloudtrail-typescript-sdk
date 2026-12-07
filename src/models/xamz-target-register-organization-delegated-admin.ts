import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRegisterOrganizationDelegatedAdmin = {
  CloudTrail20131101RegisterOrganizationDelegatedAdmin:
    "CloudTrail_20131101.RegisterOrganizationDelegatedAdmin",
} as const;
export type XAmzTargetRegisterOrganizationDelegatedAdmin =
  | (typeof XAmzTargetRegisterOrganizationDelegatedAdmin)[keyof typeof XAmzTargetRegisterOrganizationDelegatedAdmin]
  | (string & {});

export const xAmzTargetRegisterOrganizationDelegatedAdminSchema: EnumSchema<XAmzTargetRegisterOrganizationDelegatedAdmin> =
  s.enumOf<XAmzTargetRegisterOrganizationDelegatedAdmin>(XAmzTargetRegisterOrganizationDelegatedAdmin);
