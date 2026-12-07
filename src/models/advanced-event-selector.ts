import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { advancedFieldSelectorSchema, type AdvancedFieldSelector } from "./advanced-field-selector.js";

export type AdvancedEventSelector = {
  /**
   * An optional, descriptive name for an advanced event selector, such as "Log data events for only
   * two S3 buckets".
   */
  name?: string;
  /** Contains all selector statements in an advanced event selector. */
  fieldSelectors: AdvancedFieldSelector[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const advancedEventSelectorSchema: Schema<AdvancedEventSelector> = s.object<AdvancedEventSelector>(
  {
    name: s.optional(s.string()),
    fieldSelectors: s.array(s.lazy(() => advancedFieldSelectorSchema)),
    _keysMap: {
      name: "Name",
      fieldSelectors: "FieldSelectors",
    },
  },
  { additionalProperties: s.json() },
);
