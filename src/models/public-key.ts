import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PublicKey = {
  /** The DER encoded public key value in PKCS#1 format. */
  value?: string;
  /** The starting time of validity of the public key. */
  validityStartTime?: Date;
  /** The ending time of validity of the public key. */
  validityEndTime?: Date;
  /** The fingerprint of the public key. */
  fingerprint?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const publicKeySchema: Schema<PublicKey> = s.object<PublicKey>(
  {
    value: s.optional(s.string()),
    validityStartTime: s.optional(s.dateTime()),
    validityEndTime: s.optional(s.dateTime()),
    fingerprint: s.optional(s.string()),
    _keysMap: {
      value: "Value",
      validityStartTime: "ValidityStartTime",
      validityEndTime: "ValidityEndTime",
      fingerprint: "Fingerprint",
    },
  },
  { additionalProperties: s.json() },
);
