import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Widget = {
  /** The query alias used to identify the query for the widget. */
  queryAlias?: string;
  /** The SQL query statement for the widget. */
  queryStatement?: string;
  /** The query parameters for the widget. */
  queryParameters?: string[];
  /**
   * The view properties for the widget. For more information about view properties, see View
   * properties for widgets in the CloudTrail User Guide..
   */
  viewProperties?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const widgetSchema: Schema<Widget> = s.object<Widget>(
  {
    queryAlias: s.optional(s.string()),
    queryStatement: s.optional(s.string()),
    queryParameters: s.optional(s.array(s.string())),
    viewProperties: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      queryAlias: "QueryAlias",
      queryStatement: "QueryStatement",
      queryParameters: "QueryParameters",
      viewProperties: "ViewProperties",
    },
  },
  { additionalProperties: s.json() },
);
