import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RequestWidget = {
  /**
   * The query statement for the widget. For custom dashboard widgets, you can query across multiple
   * event data stores as long as all event data stores exist in your account. When a query uses ?
   * with eventTime, ? must be surrounded by single quotes as follows: '?'.
   */
  queryStatement: string;
  /**
   * The optional query parameters. The following query parameters are valid: $StartTime$,
   * $EndTime$, and $Period$.
   */
  queryParameters?: string[];
  /**
   * The view properties for the widget. For more information about view properties, see View
   * properties for widgets in the CloudTrail User Guide.
   */
  viewProperties: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const requestWidgetSchema: Schema<RequestWidget> = s.object<RequestWidget>(
  {
    queryStatement: s.string(),
    queryParameters: s.optional(s.array(s.string())),
    viewProperties: s.record(s.string(), s.string()),
    _keysMap: {
      queryStatement: "QueryStatement",
      queryParameters: "QueryParameters",
      viewProperties: "ViewProperties",
    },
  },
  { additionalProperties: s.json() },
);
