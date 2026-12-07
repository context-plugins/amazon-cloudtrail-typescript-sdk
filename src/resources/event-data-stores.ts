import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsCloudTrailEventDataStoresApiSchema,
  type XAmzTargetAwsCloudTrailEventDataStoresApi,
} from "../models/xamz-target-aws-cloud-trail-event-data-stores-api.js";
import {
  xAmzTargetDeleteEventDataStoreSchema,
  type XAmzTargetDeleteEventDataStore,
} from "../models/xamz-target-delete-event-data-store.js";
import {
  xAmzTargetGetEventDataStoreSchema,
  type XAmzTargetGetEventDataStore,
} from "../models/xamz-target-get-event-data-store.js";
import {
  xAmzTargetListEventDataStoresSchema,
  type XAmzTargetListEventDataStores,
} from "../models/xamz-target-list-event-data-stores.js";
import {
  xAmzTargetRestoreEventDataStoreSchema,
  type XAmzTargetRestoreEventDataStore,
} from "../models/xamz-target-restore-event-data-store.js";
import {
  xAmzTargetUpdateEventDataStoreSchema,
  type XAmzTargetUpdateEventDataStore,
} from "../models/xamz-target-update-event-data-store.js";
import type { Servers } from "../servers.js";

export class EventDataStores {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Event Data Store
   *
   * @remarks
   * CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would
   * like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use
   * the service as normal. For more information, see CloudTrail Lake availability change. Creates a
   * new event data store.
   *
   * @returns Success
   *
   * @throws {@link EventDataStores.CreateEventDataStoreError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createEventDataStore(
    request: EventDataStores.CreateEventDataStoreRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, EventDataStores.CreateEventDataStoreError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateEventDataStore"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsCloudTrailEventDataStoresApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: EventDataStores.CreateEventDataStoreError,
      },
      options,
    );
  }

  /**
   * Delete Event Data Store
   *
   * @remarks
   * CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would
   * like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use
   * the service as normal. For more information, see CloudTrail Lake availability change. Disables
   * the event data store specified by EventDataStore, which accepts an event data store ARN. After
   * you run DeleteEventDataStore, the event data store enters a PENDING_DELETION state, and is
   * automatically deleted after a wait period of seven days. TerminationProtectionEnabled must be
   * set to False on the event data store and the FederationStatus must be DISABLED. You cannot
   * delete an event data store if TerminationProtectionEnabled is True or the FederationStatus is
   * ENABLED. After you run DeleteEventDataStore on an event data store, you cannot run ListQueries,
   * DescribeQuery, or GetQueryResults on queries that are using an event data store in a
   * PENDING_DELETION state. An event data store in the PENDING_DELETION state does not incur costs.
   *
   * @returns Success
   *
   * @throws {@link EventDataStores.DeleteEventDataStoreError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteEventDataStore(
    request: EventDataStores.DeleteEventDataStoreRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, EventDataStores.DeleteEventDataStoreError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteEventDataStore"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteEventDataStoreSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: EventDataStores.DeleteEventDataStoreError,
      },
      options,
    );
  }

  /**
   * Get Event Data Store
   *
   * @remarks
   * CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would
   * like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use
   * the service as normal. For more information, see CloudTrail Lake availability change. Returns
   * information about an event data store specified as either an ARN or the ID portion of the ARN.
   *
   * @returns Success
   *
   * @throws {@link EventDataStores.GetEventDataStoreError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getEventDataStore(
    request: EventDataStores.GetEventDataStoreRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, EventDataStores.GetEventDataStoreError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetEventDataStore"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetEventDataStoreSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: EventDataStores.GetEventDataStoreError,
      },
      options,
    );
  }

  /**
   * List Event Data Stores
   *
   * @remarks
   * CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would
   * like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use
   * the service as normal. For more information, see CloudTrail Lake availability change. Returns
   * information about all event data stores in the account, in the current Region.
   *
   * @returns Success
   *
   * @throws {@link EventDataStores.ListEventDataStoresError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listEventDataStores(
    request: EventDataStores.ListEventDataStoresRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, EventDataStores.ListEventDataStoresError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListEventDataStores"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListEventDataStoresSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: EventDataStores.ListEventDataStoresError,
      },
      options,
    );
  }

  /**
   * Restore Event Data Store
   *
   * @remarks
   * CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would
   * like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use
   * the service as normal. For more information, see CloudTrail Lake availability change. Restores
   * a deleted event data store specified by EventDataStore, which accepts an event data store ARN.
   * You can only restore a deleted event data store within the seven-day wait period after
   * deletion. Restoring an event data store can take several minutes, depending on the size of the
   * event data store.
   *
   * @returns Success
   *
   * @throws {@link EventDataStores.RestoreEventDataStoreError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  restoreEventDataStore(
    request: EventDataStores.RestoreEventDataStoreRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, EventDataStores.RestoreEventDataStoreError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#RestoreEventDataStore"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetRestoreEventDataStoreSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: EventDataStores.RestoreEventDataStoreError,
      },
      options,
    );
  }

  /**
   * Update Event Data Store
   *
   * @remarks
   * CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would
   * like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use
   * the service as normal. For more information, see CloudTrail Lake availability change. Updates
   * an event data store. The required EventDataStore value is an ARN or the ID portion of the ARN.
   * Other parameters are optional, but at least one optional parameter must be specified, or
   * CloudTrail throws an error. RetentionPeriod is in days, and valid values are integers between 7
   * and 3653 if the BillingMode is set to EXTENDABLE_RETENTION_PRICING, or between 7 and 2557 if
   * BillingMode is set to FIXED_RETENTION_PRICING. By default, TerminationProtection is enabled.
   * For event data stores for CloudTrail events, AdvancedEventSelectors includes or excludes
   * management, data, or network activity events in your event data store. For more information
   * about AdvancedEventSelectors, see AdvancedEventSelectors. For event data stores for CloudTrail
   * Insights events, Config configuration items, Audit Manager evidence, or non-Amazon Web Services
   * events, AdvancedEventSelectors includes events of that type in your event data s
   *
   * @returns Success
   *
   * @throws {@link EventDataStores.UpdateEventDataStoreError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateEventDataStore(
    request: EventDataStores.UpdateEventDataStoreRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, EventDataStores.UpdateEventDataStoreError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateEventDataStore"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateEventDataStoreSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: EventDataStores.UpdateEventDataStoreError,
      },
      options,
    );
  }
}

export namespace EventDataStores {
  export type CreateEventDataStoreRequestParams = {
    xAmzTarget: XAmzTargetAwsCloudTrailEventDataStoresApi;
  };

  export class CreateEventDataStoreError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error409", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateEventDataStoreError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DeleteEventDataStoreRequestParams = {
    xAmzTarget: XAmzTargetDeleteEventDataStore;
  };

  export class DeleteEventDataStoreError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteEventDataStoreError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type GetEventDataStoreRequestParams = {
    xAmzTarget: XAmzTargetGetEventDataStore;
  };

  export class GetEventDataStoreError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEventDataStoreError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type ListEventDataStoresRequestParams = {
    xAmzTarget: XAmzTargetListEventDataStores;
  };

  export class ListEventDataStoresError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error403", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListEventDataStoresError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type RestoreEventDataStoreRequestParams = {
    xAmzTarget: XAmzTargetRestoreEventDataStore;
  };

  export class RestoreEventDataStoreError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<RestoreEventDataStoreError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type UpdateEventDataStoreRequestParams = {
    xAmzTarget: XAmzTargetUpdateEventDataStore;
  };

  export class UpdateEventDataStoreError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error403", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateEventDataStoreError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }
}
