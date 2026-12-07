import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartQueryResponse = {
  /** The ID of the started query. */
  queryId?: string;
  /** The account ID of the event data store owner. */
  eventDataStoreOwnerAccountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startQueryResponseSchema: Schema<StartQueryResponse> = s.object<StartQueryResponse>(
  {
    queryId: s.optional(s.string()),
    eventDataStoreOwnerAccountId: s.optional(s.string()),
    _keysMap: {
      queryId: "QueryId",
      eventDataStoreOwnerAccountId: "EventDataStoreOwnerAccountId",
    },
  },
  { additionalProperties: s.json() },
);
