import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CancelQueryRequest = {
  /**
   * The ARN (or the ID suffix of the ARN) of an event data store on which the specified query is
   * running.
   */
  eventDataStore?: string;
  /**
   * The ID of the query that you want to cancel. The QueryId comes from the response of a
   * StartQuery operation.
   */
  queryId: string;
  /** The account ID of the event data store owner. */
  eventDataStoreOwnerAccountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelQueryRequestSchema: Schema<CancelQueryRequest> = s.object<CancelQueryRequest>(
  {
    eventDataStore: s.optional(s.string()),
    queryId: s.string(),
    eventDataStoreOwnerAccountId: s.optional(s.string()),
    _keysMap: {
      eventDataStore: "EventDataStore",
      queryId: "QueryId",
      eventDataStoreOwnerAccountId: "EventDataStoreOwnerAccountId",
    },
  },
  { additionalProperties: s.json() },
);
