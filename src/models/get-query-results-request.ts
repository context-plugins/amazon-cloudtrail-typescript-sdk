import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetQueryResultsRequest = {
  /** The ARN (or ID suffix of the ARN) of the event data store against which the query was run. */
  eventDataStore?: string;
  /** The ID of the query for which you want to get results. */
  queryId: string;
  /** A token you can use to get the next page of query results. */
  nextToken?: string;
  /** The maximum number of query results to display on a single page. */
  maxQueryResults?: number;
  /** The account ID of the event data store owner. */
  eventDataStoreOwnerAccountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getQueryResultsRequestSchema: Schema<GetQueryResultsRequest> = s.object<GetQueryResultsRequest>(
  {
    eventDataStore: s.optional(s.string()),
    queryId: s.string(),
    nextToken: s.optional(s.string()),
    maxQueryResults: s.optional(s.int()),
    eventDataStoreOwnerAccountId: s.optional(s.string()),
    _keysMap: {
      eventDataStore: "EventDataStore",
      queryId: "QueryId",
      nextToken: "NextToken",
      maxQueryResults: "MaxQueryResults",
      eventDataStoreOwnerAccountId: "EventDataStoreOwnerAccountId",
    },
  },
  { additionalProperties: s.json() },
);
