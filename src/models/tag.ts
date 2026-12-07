import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Tag = {
  /**
   * The key in a key-value pair. The key must be must be no longer than 128 Unicode characters. The
   * key must be unique for the resource to which it applies.
   */
  key: string;
  /**
   * The value in a key-value pair of a tag. The value must be no longer than 256 Unicode
   * characters.
   */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagSchema: Schema<Tag> = s.object<Tag>(
  {
    key: s.string(),
    value: s.optional(s.string()),
    _keysMap: {
      key: "Key",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
