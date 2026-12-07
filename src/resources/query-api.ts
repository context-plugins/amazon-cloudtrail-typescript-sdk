import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsCloudTrailQueryApiSchema,
  type XAmzTargetAwsCloudTrailQueryApi,
} from "../models/xamz-target-aws-cloud-trail-query-api.js";
import {
  xAmzTargetDescribeQuerySchema,
  type XAmzTargetDescribeQuery,
} from "../models/xamz-target-describe-query.js";
import {
  xAmzTargetGenerateQuerySchema,
  type XAmzTargetGenerateQuery,
} from "../models/xamz-target-generate-query.js";
import {
  xAmzTargetListQueriesSchema,
  type XAmzTargetListQueries,
} from "../models/xamz-target-list-queries.js";
import { xAmzTargetStartQuerySchema, type XAmzTargetStartQuery } from "../models/xamz-target-start-query.js";
import type { Servers } from "../servers.js";

export class QueryApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Cancel Query
   *
   * @remarks
   * CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would
   * like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use
   * the service as normal. For more information, see CloudTrail Lake availability change. Cancels a
   * query if the query is not in a terminated state, such as CANCELLED, FAILED, TIMED_OUT, or
   * FINISHED. You must specify an ARN value for EventDataStore. The ID of the query that you want
   * to cancel is also required. When you run CancelQuery, the query status might show as CANCELLED
   * even if the operation is not yet finished.
   *
   * @returns Success
   *
   * @throws {@link QueryApi.CancelQueryError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  cancelQuery(
    request: QueryApi.CancelQueryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, QueryApi.CancelQueryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CancelQuery"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAwsCloudTrailQueryApiSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: QueryApi.CancelQueryError,
      },
      options,
    );
  }

  /**
   * Describe Query
   *
   * @remarks
   * CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would
   * like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use
   * the service as normal. For more information, see CloudTrail Lake availability change. Returns
   * metadata about a query, including query run time in milliseconds, number of events scanned and
   * matched, and query status. If the query results were delivered to an S3 bucket, the response
   * also provides the S3 URI and the delivery status. You must specify either QueryId or
   * QueryAlias. Specifying the QueryAlias parameter returns information about the last query run
   * for the alias. You can provide RefreshId along with QueryAlias to view the query results of a
   * dashboard query for the specified RefreshId.
   *
   * @returns Success
   *
   * @throws {@link QueryApi.DescribeQueryError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeQuery(
    request: QueryApi.DescribeQueryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, QueryApi.DescribeQueryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeQuery"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeQuerySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: QueryApi.DescribeQueryError,
      },
      options,
    );
  }

  /**
   * Generate Query
   *
   * @remarks
   * CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would
   * like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use
   * the service as normal. For more information, see CloudTrail Lake availability change. Generates
   * a query from a natural language prompt. This operation uses generative artificial intelligence
   * (generative AI) to produce a ready-to-use SQL query from the prompt. The prompt can be a
   * question or a statement about the event data in your event data store. For example, you can
   * enter prompts like "What are my top errors in the past month?" and “Give me a list of users
   * that used SNS.” The prompt must be in English. For information about limitations, permissions,
   * and supported Regions, see Create CloudTrail Lake queries from natural language prompts in the
   * CloudTrail user guide. Do not include any personally identifying, confidential, or sensitive
   * information in your prompts. This feature uses generative AI large language models (LLMs); we
   * recommend double-checking the LLM response.
   *
   * @returns Success
   *
   * @throws {@link QueryApi.GenerateQueryError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  generateQuery(
    request: QueryApi.GenerateQueryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, QueryApi.GenerateQueryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GenerateQuery"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGenerateQuerySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: QueryApi.GenerateQueryError,
      },
      options,
    );
  }

  /**
   * List Queries
   *
   * @remarks
   * CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would
   * like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use
   * the service as normal. For more information, see CloudTrail Lake availability change. Returns a
   * list of queries and query statuses for the past seven days. You must specify an ARN value for
   * EventDataStore. Optionally, to shorten the list of results, you can specify a time range,
   * formatted as timestamps, by adding StartTime and EndTime parameters, and a QueryStatus value.
   * Valid values for QueryStatus include QUEUED, RUNNING, FINISHED, FAILED, TIMED_OUT, or
   * CANCELLED.
   *
   * @returns Success
   *
   * @throws {@link QueryApi.ListQueriesError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listQueries(
    request: QueryApi.ListQueriesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, QueryApi.ListQueriesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListQueries"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListQueriesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: QueryApi.ListQueriesError,
      },
      options,
    );
  }

  /**
   * Start Query
   *
   * @remarks
   * CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would
   * like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use
   * the service as normal. For more information, see CloudTrail Lake availability change. Starts a
   * CloudTrail Lake query. Use the QueryStatement parameter to provide your SQL query, enclosed in
   * single quotation marks. Use the optional DeliveryS3Uri parameter to deliver the query results
   * to an S3 bucket. StartQuery requires you specify either the QueryStatement parameter, or a
   * QueryAlias and any QueryParameters. In the current release, the QueryAlias and QueryParameters
   * parameters are used only for the queries that populate the CloudTrail Lake dashboards.
   *
   * @returns Success
   *
   * @throws {@link QueryApi.StartQueryError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startQuery(
    request: QueryApi.StartQueryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, QueryApi.StartQueryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartQuery"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStartQuerySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: QueryApi.StartQueryError,
      },
      options,
    );
  }
}

export namespace QueryApi {
  export type CancelQueryRequestParams = {
    xAmzTarget: XAmzTargetAwsCloudTrailQueryApi;
  };

  export class CancelQueryError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelQueryError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type DescribeQueryRequestParams = {
    xAmzTarget: XAmzTargetDescribeQuery;
  };

  export class DescribeQueryError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeQueryError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type GenerateQueryRequestParams = {
    xAmzTarget: XAmzTargetGenerateQuery;
  };

  export class GenerateQueryError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GenerateQueryError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type ListQueriesRequestParams = {
    xAmzTarget: XAmzTargetListQueries;
  };

  export class ListQueriesError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListQueriesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type StartQueryRequestParams = {
    xAmzTarget: XAmzTargetStartQuery;
  };

  export class StartQueryError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error403", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartQueryError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }
}
