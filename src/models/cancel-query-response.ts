import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  queryStatusAwsCloudTrailQueryApiSchema,
  type QueryStatusAwsCloudTrailQueryApi,
} from "./query-status-aws-cloud-trail-query-api.js";

export type CancelQueryResponse = {
  /** The ID of the canceled query. */
  queryId: string;
  /**
   * Shows the status of a query after a CancelQuery request. Typically, the values shown are either
   * RUNNING or CANCELLED.
   */
  queryStatus: QueryStatusAwsCloudTrailQueryApi;
  /** The account ID of the event data store owner. */
  eventDataStoreOwnerAccountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelQueryResponseSchema: Schema<CancelQueryResponse> = s.object<CancelQueryResponse>(
  {
    queryId: s.string(),
    queryStatus: queryStatusAwsCloudTrailQueryApiSchema,
    eventDataStoreOwnerAccountId: s.optional(s.string()),
    _keysMap: {
      queryId: "QueryId",
      queryStatus: "QueryStatus",
      eventDataStoreOwnerAccountId: "EventDataStoreOwnerAccountId",
    },
  },
  { additionalProperties: s.json() },
);
