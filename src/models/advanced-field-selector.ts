import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AdvancedFieldSelector = {
  /**
   * A field in a CloudTrail event record on which to filter events to be logged. For event data
   * stores for CloudTrail Insights events, Config configuration items, Audit Manager evidence, or
   * events outside of Amazon Web Services, the field is used only for selecting events as filtering
   * is not supported. For more information, see AdvancedFieldSelector in the CloudTrail API
   * Reference. Selectors don't support the use of wildcards like * . To match multiple values with
   * a single condition, you may use StartsWith, EndsWith, NotStartsWith, or NotEndsWith to
   * explicitly match the beginning or end of the eve
   */
  field: string;
  /**
   * An operator that includes events that match the exact value of the event record field specified
   * as the value of Field. This is the only valid operator that you can use with the readOnly,
   * eventCategory, and resources.type fields.
   */
  equals?: string[];
  /**
   * An operator that includes events that match the first few characters of the event record field
   * specified as the value of Field.
   */
  startsWith?: string[];
  /**
   * An operator that includes events that match the last few characters of the event record field
   * specified as the value of Field.
   */
  endsWith?: string[];
  /**
   * An operator that excludes events that match the exact value of the event record field specified
   * as the value of Field.
   */
  notEquals?: string[];
  /**
   * An operator that excludes events that match the first few characters of the event record field
   * specified as the value of Field.
   */
  notStartsWith?: string[];
  /**
   * An operator that excludes events that match the last few characters of the event record field
   * specified as the value of Field.
   */
  notEndsWith?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const advancedFieldSelectorSchema: Schema<AdvancedFieldSelector> = s.object<AdvancedFieldSelector>(
  {
    field: s.string(),
    equals: s.optional(s.array(s.string())),
    startsWith: s.optional(s.array(s.string())),
    endsWith: s.optional(s.array(s.string())),
    notEquals: s.optional(s.array(s.string())),
    notStartsWith: s.optional(s.array(s.string())),
    notEndsWith: s.optional(s.array(s.string())),
    _keysMap: {
      field: "Field",
      equals: "Equals",
      startsWith: "StartsWith",
      endsWith: "EndsWith",
      notEquals: "NotEquals",
      notStartsWith: "NotStartsWith",
      notEndsWith: "NotEndsWith",
    },
  },
  { additionalProperties: s.json() },
);
