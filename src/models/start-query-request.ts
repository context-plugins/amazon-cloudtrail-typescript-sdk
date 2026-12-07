import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartQueryRequest = {
  /** The SQL code of your query. */
  queryStatement?: string;
  /** The URI for the S3 bucket where CloudTrail delivers the query results. */
  deliveryS3Uri?: string;
  /** The alias that identifies a query template. */
  queryAlias?: string;
  /** The query parameters for the specified QueryAlias. */
  queryParameters?: string[];
  /** The account ID of the event data store owner. */
  eventDataStoreOwnerAccountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startQueryRequestSchema: Schema<StartQueryRequest> = s.object<StartQueryRequest>(
  {
    queryStatement: s.optional(s.string()),
    deliveryS3Uri: s.optional(s.string()),
    queryAlias: s.optional(s.string()),
    queryParameters: s.optional(s.array(s.string())),
    eventDataStoreOwnerAccountId: s.optional(s.string()),
    _keysMap: {
      queryStatement: "QueryStatement",
      deliveryS3Uri: "DeliveryS3Uri",
      queryAlias: "QueryAlias",
      queryParameters: "QueryParameters",
      eventDataStoreOwnerAccountId: "EventDataStoreOwnerAccountId",
    },
  },
  { additionalProperties: s.json() },
);
