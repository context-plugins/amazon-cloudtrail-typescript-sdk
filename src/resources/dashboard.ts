import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsCloudTrailDashboardApiSchema,
  type XAmzTargetAwsCloudTrailDashboardApi,
} from "../models/xamz-target-aws-cloud-trail-dashboard-api.js";
import {
  xAmzTargetDeleteDashboardSchema,
  type XAmzTargetDeleteDashboard,
} from "../models/xamz-target-delete-dashboard.js";
import {
  xAmzTargetGetDashboardSchema,
  type XAmzTargetGetDashboard,
} from "../models/xamz-target-get-dashboard.js";
import {
  xAmzTargetListDashboardsSchema,
  type XAmzTargetListDashboards,
} from "../models/xamz-target-list-dashboards.js";
import {
  xAmzTargetUpdateDashboardSchema,
  type XAmzTargetUpdateDashboard,
} from "../models/xamz-target-update-dashboard.js";
import type { Servers } from "../servers.js";

export class Dashboard {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Dashboard
   *
   * @remarks
   * CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would
   * like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use
   * the service as normal. For more information, see CloudTrail Lake availability change. Creates a
   * custom dashboard or the Highlights dashboard. Custom dashboards - Custom dashboards allow you
   * to query events in any event data store type. You can add up to 10 widgets to a custom
   * dashboard. You can manually refresh a custom dashboard, or you can set a refresh schedule.
   * Highlights dashboard - You can create the Highlights dashboard to see a summary of key user
   * activities and API usage across all your event data stores. CloudTrail Lake manages the
   * Highlights dashboard and refreshes the dashboard every 6 hours. To create the Highlights
   * dashboard, you must set and enable a refresh schedule. CloudTrail runs queries to populate the
   * dashboard's widgets during a manual or scheduled refresh. CloudTrail must be granted
   * permissions to run the StartQuery operation on your behalf. To provide permissions, run the
   * PutResourcePolicy operation to attach a resource-based policy to each event data store. For
   * more inform
   *
   * @returns Success
   *
   * @throws {@link Dashboard.CreateDashboardError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createDashboard(
    request: Dashboard.CreateDashboardRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Dashboard.CreateDashboardError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateDashboard"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsCloudTrailDashboardApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Dashboard.CreateDashboardError,
      },
      options,
    );
  }

  /**
   * Delete Dashboard
   *
   * @remarks
   * CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would
   * like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use
   * the service as normal. For more information, see CloudTrail Lake availability change. Deletes
   * the specified dashboard. You cannot delete a dashboard that has termination protection enabled.
   *
   * @returns Success
   *
   * @throws {@link Dashboard.DeleteDashboardError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteDashboard(
    request: Dashboard.DeleteDashboardRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Dashboard.DeleteDashboardError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteDashboard"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteDashboardSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Dashboard.DeleteDashboardError,
      },
      options,
    );
  }

  /**
   * Get Dashboard
   *
   * @remarks
   * CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would
   * like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use
   * the service as normal. For more information, see CloudTrail Lake availability change. Returns
   * the specified dashboard.
   *
   * @returns Success
   *
   * @throws {@link Dashboard.GetDashboardError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getDashboard(
    request: Dashboard.GetDashboardRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Dashboard.GetDashboardError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetDashboard"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetDashboardSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Dashboard.GetDashboardError,
      },
      options,
    );
  }

  /**
   * List Dashboards
   *
   * @remarks
   * CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would
   * like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use
   * the service as normal. For more information, see CloudTrail Lake availability change. Returns
   * information about all dashboards in the account, in the current Region.
   *
   * @returns Success
   *
   * @throws {@link Dashboard.ListDashboardsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listDashboards(
    request: Dashboard.ListDashboardsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Dashboard.ListDashboardsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListDashboards"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListDashboardsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Dashboard.ListDashboardsError,
      },
      options,
    );
  }

  /**
   * Update Dashboard
   *
   * @remarks
   * CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would
   * like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use
   * the service as normal. For more information, see CloudTrail Lake availability change. Updates
   * the specified dashboard. To set a refresh schedule, CloudTrail must be granted permissions to
   * run the StartDashboardRefresh operation to refresh the dashboard on your behalf. To provide
   * permissions, run the PutResourcePolicy operation to attach a resource-based policy to the
   * dashboard. For more information, see Resource-based policy example for a dashboard in the
   * CloudTrail User Guide. CloudTrail runs queries to populate the dashboard's widgets during a
   * manual or scheduled refresh. CloudTrail must be granted permissions to run the StartQuery
   * operation on your behalf. To provide permissions, run the PutResourcePolicy operation to attach
   * a resource-based policy to each event data store. For more information, see Example: Allow
   * CloudTrail to run queries to populate a dashboard in the CloudTrail User Guide.
   *
   * @returns Success
   *
   * @throws {@link Dashboard.UpdateDashboardError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateDashboard(
    request: Dashboard.UpdateDashboardRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Dashboard.UpdateDashboardError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateDashboard"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateDashboardSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Dashboard.UpdateDashboardError,
      },
      options,
    );
  }
}

export namespace Dashboard {
  export type CreateDashboardRequestParams = {
    xAmzTarget: XAmzTargetAwsCloudTrailDashboardApi;
  };

  export class CreateDashboardError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDashboardError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteDashboardRequestParams = {
    xAmzTarget: XAmzTargetDeleteDashboard;
  };

  export class DeleteDashboardError extends ApiError {
    declare readonly payload: Declared<"error409", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDashboardError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetDashboardRequestParams = {
    xAmzTarget: XAmzTargetGetDashboard;
  };

  export class GetDashboardError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetDashboardError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListDashboardsRequestParams = {
    xAmzTarget: XAmzTargetListDashboards;
  };

  export class ListDashboardsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListDashboardsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateDashboardRequestParams = {
    xAmzTarget: XAmzTargetUpdateDashboard;
  };

  export class UpdateDashboardError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDashboardError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
