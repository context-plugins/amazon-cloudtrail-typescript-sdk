import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RegisterOrganizationDelegatedAdminRequest = {
  /** An organization member account ID that you want to designate as a delegated administrator. */
  memberAccountId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registerOrganizationDelegatedAdminRequestSchema: Schema<RegisterOrganizationDelegatedAdminRequest> =
  s.object<RegisterOrganizationDelegatedAdminRequest>(
    {
      memberAccountId: s.string(),
      _keysMap: {
        memberAccountId: "MemberAccountId",
      },
    },
    { additionalProperties: s.json() },
  );
