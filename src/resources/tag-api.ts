import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsCloudTrailTagApiSchema,
  type XAmzTargetAwsCloudTrailTagApi,
} from "../models/xamz-target-aws-cloud-trail-tag-api.js";
import { xAmzTargetListTagsSchema, type XAmzTargetListTags } from "../models/xamz-target-list-tags.js";
import { xAmzTargetRemoveTagsSchema, type XAmzTargetRemoveTags } from "../models/xamz-target-remove-tags.js";
import type { Servers } from "../servers.js";

export class TagApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add Tags
   *
   * @remarks
   * Adds one or more tags to a trail, event data store, dashboard, or channel, up to a limit of 50.
   * Overwrites an existing tag's value when a new value is specified for an existing tag key. Tag
   * key names must be unique; you cannot have two keys with the same name but different values. If
   * you specify a key without a value, the tag will be created with the specified key and a value
   * of null. You can tag a trail or event data store that applies to all Amazon Web Services
   * Regions only from the Region in which the trail or event data store was created (also known as
   * its home Region).
   *
   * @returns Success
   *
   * @throws {@link TagApi.AddTagsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  addTags(
    request: TagApi.AddTagsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, TagApi.AddTagsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#AddTags"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAwsCloudTrailTagApiSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: TagApi.AddTagsError,
      },
      options,
    );
  }

  /**
   * List Tags
   *
   * @remarks
   * Lists the tags for the specified trails, event data stores, dashboards, or channels in the
   * current Region.
   *
   * @returns Success
   *
   * @throws {@link TagApi.ListTagsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listTags(
    request: TagApi.ListTagsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, TagApi.ListTagsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListTags"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListTagsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: TagApi.ListTagsError,
      },
      options,
    );
  }

  /**
   * Remove Tags
   *
   * @remarks
   * Removes the specified tags from a trail, event data store, dashboard, or channel.
   *
   * @returns Success
   *
   * @throws {@link TagApi.RemoveTagsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  removeTags(
    request: TagApi.RemoveTagsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, TagApi.RemoveTagsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#RemoveTags"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetRemoveTagsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: TagApi.RemoveTagsError,
      },
      options,
    );
  }
}

export namespace TagApi {
  export type AddTagsRequestParams = {
    xAmzTarget: XAmzTargetAwsCloudTrailTagApi;
  };

  export class AddTagsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error409", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddTagsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type ListTagsRequestParams = {
    xAmzTarget: XAmzTargetListTags;
  };

  export class ListTagsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type RemoveTagsRequestParams = {
    xAmzTarget: XAmzTargetRemoveTags;
  };

  export class RemoveTagsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error409", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<RemoveTagsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }
}
