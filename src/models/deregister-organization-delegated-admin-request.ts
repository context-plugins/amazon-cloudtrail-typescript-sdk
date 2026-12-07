import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeregisterOrganizationDelegatedAdminRequest = {
  /**
   * A delegated administrator account ID. This is a member account in an organization that is
   * currently designated as a delegated administrator.
   */
  delegatedAdminAccountId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deregisterOrganizationDelegatedAdminRequestSchema: Schema<DeregisterOrganizationDelegatedAdminRequest> =
  s.object<DeregisterOrganizationDelegatedAdminRequest>(
    {
      delegatedAdminAccountId: s.string(),
      _keysMap: {
        delegatedAdminAccountId: "DelegatedAdminAccountId",
      },
    },
    { additionalProperties: s.json() },
  );
