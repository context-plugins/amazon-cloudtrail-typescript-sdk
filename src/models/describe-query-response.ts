import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deliveryStatusSchema, type DeliveryStatus } from "./delivery-status.js";
import {
  queryStatisticsForDescribeQuerySchema,
  type QueryStatisticsForDescribeQuery,
} from "./query-statistics-for-describe-query.js";
import {
  queryStatusDescribeQueryResponseSchema,
  type QueryStatusDescribeQueryResponse,
} from "./query-status-describe-query-response.js";

export type DescribeQueryResponse = {
  /** The ID of the query. */
  queryId?: string;
  /** The SQL code of a query. */
  queryString?: string;
  /**
   * The status of a query. Values for QueryStatus include QUEUED, RUNNING, FINISHED, FAILED,
   * TIMED_OUT, or CANCELLED
   */
  queryStatus?: QueryStatusDescribeQueryResponse;
  queryStatistics?: QueryStatisticsForDescribeQuery;
  /** The error message returned if a query failed. */
  errorMessage?: string;
  /** The URI for the S3 bucket where CloudTrail delivered query results, if applicable. */
  deliveryS3Uri?: string;
  /** The delivery status. */
  deliveryStatus?: DeliveryStatus;
  /**
   * The prompt used for a generated query. For information about generated queries, see Create
   * CloudTrail Lake queries from natural language prompts in the CloudTrail user guide.
   */
  prompt?: string;
  /** The account ID of the event data store owner. */
  eventDataStoreOwnerAccountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeQueryResponseSchema: Schema<DescribeQueryResponse> = s.object<DescribeQueryResponse>(
  {
    queryId: s.optional(s.string()),
    queryString: s.optional(s.string()),
    queryStatus: s.optional(s.lazy(() => queryStatusDescribeQueryResponseSchema)),
    queryStatistics: s.optional(s.lazy(() => queryStatisticsForDescribeQuerySchema)),
    errorMessage: s.optional(s.string()),
    deliveryS3Uri: s.optional(s.string()),
    deliveryStatus: s.optional(s.lazy(() => deliveryStatusSchema)),
    prompt: s.optional(s.string()),
    eventDataStoreOwnerAccountId: s.optional(s.string()),
    _keysMap: {
      queryId: "QueryId",
      queryString: "QueryString",
      queryStatus: "QueryStatus",
      queryStatistics: "QueryStatistics",
      errorMessage: "ErrorMessage",
      deliveryS3Uri: "DeliveryS3Uri",
      deliveryStatus: "DeliveryStatus",
      prompt: "Prompt",
      eventDataStoreOwnerAccountId: "EventDataStoreOwnerAccountId",
    },
  },
  { additionalProperties: s.json() },
);
