import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { publicKeySchema, type PublicKey } from "./public-key.js";

export type ListPublicKeysResponse = {
  /**
   * Contains an array of PublicKey objects. The returned public keys may have validity time ranges
   * that overlap.
   */
  publicKeyList?: PublicKey[];
  /** Reserved for future use. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPublicKeysResponseSchema: Schema<ListPublicKeysResponse> = s.object<ListPublicKeysResponse>(
  {
    publicKeyList: s.optional(s.array(s.lazy(() => publicKeySchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      publicKeyList: "PublicKeyList",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
