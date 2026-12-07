import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeKeySchema, type AttributeKey } from "./attribute-key.js";

export type LookupAttribute = {
  /** Specifies an attribute on which to filter the events returned. */
  attributeKey: AttributeKey;
  /**
   * Specifies a value for the specified AttributeKey. The maximum length for the AttributeValue is
   * 2000 characters. The following characters ('_', ' ', ',', '\\n') count as two characters
   * towards the 2000 character limit.
   */
  attributeValue: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lookupAttributeSchema: Schema<LookupAttribute> = s.object<LookupAttribute>(
  {
    attributeKey: attributeKeySchema,
    attributeValue: s.string(),
    _keysMap: {
      attributeKey: "AttributeKey",
      attributeValue: "AttributeValue",
    },
  },
  { additionalProperties: s.json() },
);
