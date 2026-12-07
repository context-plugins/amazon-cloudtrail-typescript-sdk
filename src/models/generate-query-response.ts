import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GenerateQueryResponse = {
  /** The SQL query statement generated from the prompt. */
  queryStatement?: string;
  /**
   * An alias that identifies the prompt. When you run the StartQuery operation, you can pass in
   * either the QueryAlias or QueryStatement parameter.
   */
  queryAlias?: string;
  /** The account ID of the event data store owner. */
  eventDataStoreOwnerAccountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const generateQueryResponseSchema: Schema<GenerateQueryResponse> = s.object<GenerateQueryResponse>(
  {
    queryStatement: s.optional(s.string()),
    queryAlias: s.optional(s.string()),
    eventDataStoreOwnerAccountId: s.optional(s.string()),
    _keysMap: {
      queryStatement: "QueryStatement",
      queryAlias: "QueryAlias",
      eventDataStoreOwnerAccountId: "EventDataStoreOwnerAccountId",
    },
  },
  { additionalProperties: s.json() },
);
