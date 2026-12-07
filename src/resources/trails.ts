import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsCloudTrailTrailsApiSchema,
  type XAmzTargetAwsCloudTrailTrailsApi,
} from "../models/xamz-target-aws-cloud-trail-trails-api.js";
import {
  xAmzTargetDeleteTrailSchema,
  type XAmzTargetDeleteTrail,
} from "../models/xamz-target-delete-trail.js";
import {
  xAmzTargetDescribeTrailsSchema,
  type XAmzTargetDescribeTrails,
} from "../models/xamz-target-describe-trails.js";
import { xAmzTargetGetTrailSchema, type XAmzTargetGetTrail } from "../models/xamz-target-get-trail.js";
import { xAmzTargetListTrailsSchema, type XAmzTargetListTrails } from "../models/xamz-target-list-trails.js";
import {
  xAmzTargetUpdateTrailSchema,
  type XAmzTargetUpdateTrail,
} from "../models/xamz-target-update-trail.js";
import type { Servers } from "../servers.js";

export class Trails {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Trail
   *
   * @remarks
   * Creates a trail that specifies the settings for delivery of log data to an Amazon S3 bucket.
   *
   * @returns Success
   *
   * @throws {@link Trails.CreateTrailError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createTrail(
    request: Trails.CreateTrailRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Trails.CreateTrailError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateTrail"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAwsCloudTrailTrailsApiSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Trails.CreateTrailError,
      },
      options,
    );
  }

  /**
   * Delete Trail
   *
   * @remarks
   * Deletes a trail. This operation must be called from the Region in which the trail was created.
   * DeleteTrail cannot be called on the shadow trails (replicated trails in other Regions) of a
   * trail that is enabled in all Regions. While deleting a CloudTrail trail is an irreversible
   * action, CloudTrail does not delete log files in the Amazon S3 bucket for that trail, the Amazon
   * S3 bucket itself, or the CloudWatchlog group to which the trail delivers events. Deleting a
   * multi-Region trail will stop logging of events in all Amazon Web Services Regions enabled in
   * your Amazon Web Services account. Deleting a single-Region trail will stop logging of events in
   * that Region only. It will not stop logging of events in other Regions even if the trails in
   * those other Regions have identical names to the deleted trail. For information about account
   * closure and deletion of CloudTrail trails, see
   * https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-account-closure.html.
   *
   * @returns Success
   *
   * @throws {@link Trails.DeleteTrailError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteTrail(
    request: Trails.DeleteTrailRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Trails.DeleteTrailError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteTrail"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteTrailSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Trails.DeleteTrailError,
      },
      options,
    );
  }

  /**
   * Describe Trails
   *
   * @remarks
   * Retrieves settings for one or more trails associated with the current Region for your account.
   *
   * @returns Success
   *
   * @throws {@link Trails.DescribeTrailsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeTrails(
    request: Trails.DescribeTrailsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Trails.DescribeTrailsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeTrails"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeTrailsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Trails.DescribeTrailsError,
      },
      options,
    );
  }

  /**
   * Get Trail
   *
   * @remarks
   * Returns settings information for a specified trail.
   *
   * @returns Success
   *
   * @throws {@link Trails.GetTrailError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getTrail(
    request: Trails.GetTrailRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Trails.GetTrailError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetTrail"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetTrailSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Trails.GetTrailError,
      },
      options,
    );
  }

  /**
   * List Trails
   *
   * @remarks
   * Lists trails that are in the current account.
   *
   * @returns Success
   *
   * @throws {@link Trails.ListTrailsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listTrails(
    request: Trails.ListTrailsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Trails.ListTrailsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListTrails"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListTrailsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Trails.ListTrailsError,
      },
      options,
    );
  }

  /**
   * Update Trail
   *
   * @remarks
   * Updates trail settings that control what events you are logging, and how to handle log files.
   * Changes to a trail do not require stopping the CloudTrail service. Use this action to designate
   * an existing bucket for log delivery. If the existing bucket has previously been a target for
   * CloudTrail log files, an IAM policy exists for the bucket. UpdateTrail must be called from the
   * Region in which the trail was created; otherwise, an InvalidHomeRegionException is thrown.
   *
   * @returns Success
   *
   * @throws {@link Trails.UpdateTrailError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateTrail(
    request: Trails.UpdateTrailRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Trails.UpdateTrailError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateTrail"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateTrailSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Trails.UpdateTrailError,
      },
      options,
    );
  }
}

export namespace Trails {
  export type CreateTrailRequestParams = {
    xAmzTarget: XAmzTargetAwsCloudTrailTrailsApi;
  };

  export class CreateTrailError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error409", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateTrailError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DeleteTrailRequestParams = {
    xAmzTarget: XAmzTargetDeleteTrail;
  };

  export class DeleteTrailError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error409", undefined>
      | Declared<"error403", undefined>
      | Declared<"error429", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteTrailError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DescribeTrailsRequestParams = {
    xAmzTarget: XAmzTargetDescribeTrails;
  };

  export class DescribeTrailsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error403", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeTrailsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type GetTrailRequestParams = {
    xAmzTarget: XAmzTargetGetTrail;
  };

  export class GetTrailError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetTrailError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ListTrailsRequestParams = {
    xAmzTarget: XAmzTargetListTrails;
  };

  export class ListTrailsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListTrailsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateTrailRequestParams = {
    xAmzTarget: XAmzTargetUpdateTrail;
  };

  export class UpdateTrailError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error409", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateTrailError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }
}
