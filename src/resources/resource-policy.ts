import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsCloudTrailResourcePolicyApiSchema,
  type XAmzTargetAwsCloudTrailResourcePolicyApi,
} from "../models/xamz-target-aws-cloud-trail-resource-policy-api.js";
import {
  xAmzTargetGetResourcePolicySchema,
  type XAmzTargetGetResourcePolicy,
} from "../models/xamz-target-get-resource-policy.js";
import {
  xAmzTargetPutResourcePolicySchema,
  type XAmzTargetPutResourcePolicy,
} from "../models/xamz-target-put-resource-policy.js";
import type { Servers } from "../servers.js";

export class ResourcePolicy {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Resource Policy
   *
   * @remarks
   * Deletes the resource-based policy attached to the CloudTrail event data store, dashboard, or
   * channel.
   *
   * @returns Success
   *
   * @throws {@link ResourcePolicy.DeleteResourcePolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteResourcePolicy(
    request: ResourcePolicy.DeleteResourcePolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ResourcePolicy.DeleteResourcePolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteResourcePolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsCloudTrailResourcePolicyApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ResourcePolicy.DeleteResourcePolicyError,
      },
      options,
    );
  }

  /**
   * Get Resource Policy
   *
   * @remarks
   * Retrieves the JSON text of the resource-based policy document attached to the CloudTrail event
   * data store, dashboard, or channel.
   *
   * @returns Success
   *
   * @throws {@link ResourcePolicy.GetResourcePolicyError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getResourcePolicy(
    request: ResourcePolicy.GetResourcePolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ResourcePolicy.GetResourcePolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetResourcePolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetResourcePolicySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ResourcePolicy.GetResourcePolicyError,
      },
      options,
    );
  }

  /**
   * Put Resource Policy
   *
   * @remarks
   * Attaches a resource-based permission policy to a CloudTrail event data store, dashboard, or
   * channel. For more information about resource-based policies, see CloudTrail resource-based
   * policy examples in the CloudTrail User Guide.
   *
   * @returns Success
   *
   * @throws {@link ResourcePolicy.PutResourcePolicyError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putResourcePolicy(
    request: ResourcePolicy.PutResourcePolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ResourcePolicy.PutResourcePolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutResourcePolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutResourcePolicySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ResourcePolicy.PutResourcePolicyError,
      },
      options,
    );
  }
}

export namespace ResourcePolicy {
  export type DeleteResourcePolicyRequestParams = {
    xAmzTarget: XAmzTargetAwsCloudTrailResourcePolicyApi;
  };

  export class DeleteResourcePolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteResourcePolicyError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GetResourcePolicyRequestParams = {
    xAmzTarget: XAmzTargetGetResourcePolicy;
  };

  export class GetResourcePolicyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetResourcePolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type PutResourcePolicyRequestParams = {
    xAmzTarget: XAmzTargetPutResourcePolicy;
  };

  export class PutResourcePolicyError extends ApiError {
    declare readonly payload: Declared<"error409", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutResourcePolicyError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
