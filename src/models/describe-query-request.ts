import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeQueryRequest = {
  /**
   * The ARN (or the ID suffix of the ARN) of an event data store on which the specified query was
   * run.
   */
  eventDataStore?: string;
  /** The query ID. */
  queryId?: string;
  /** The alias that identifies a query template. */
  queryAlias?: string;
  /** The ID of the dashboard refresh. */
  refreshId?: string;
  /** The account ID of the event data store owner. */
  eventDataStoreOwnerAccountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeQueryRequestSchema: Schema<DescribeQueryRequest> = s.object<DescribeQueryRequest>(
  {
    eventDataStore: s.optional(s.string()),
    queryId: s.optional(s.string()),
    queryAlias: s.optional(s.string()),
    refreshId: s.optional(s.string()),
    eventDataStoreOwnerAccountId: s.optional(s.string()),
    _keysMap: {
      eventDataStore: "EventDataStore",
      queryId: "QueryId",
      queryAlias: "QueryAlias",
      refreshId: "RefreshId",
      eventDataStoreOwnerAccountId: "EventDataStoreOwnerAccountId",
    },
  },
  { additionalProperties: s.json() },
);
