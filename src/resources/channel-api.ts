import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetDeleteChannelSchema,
  type XAmzTargetDeleteChannel,
} from "../models/xamz-target-delete-channel.js";
import { xAmzTargetGetChannelSchema, type XAmzTargetGetChannel } from "../models/xamz-target-get-channel.js";
import {
  xAmzTargetListChannelsSchema,
  type XAmzTargetListChannels,
} from "../models/xamz-target-list-channels.js";
import {
  xAmzTargetUpdateChannelSchema,
  type XAmzTargetUpdateChannel,
} from "../models/xamz-target-update-channel.js";
import { xAmzTargetSchema, type XAmzTarget } from "../models/xamz-target.js";
import type { Servers } from "../servers.js";

export class ChannelApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Channel
   *
   * @remarks
   * CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would
   * like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use
   * the service as normal. For more information, see CloudTrail Lake availability change. Creates a
   * channel for CloudTrail to ingest events from a partner or external source. After you create a
   * channel, a CloudTrail Lake event data store can log events from the partner or source that you
   * specify.
   *
   * @returns Success
   *
   * @throws {@link ChannelApi.CreateChannelError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createChannel(
    request: ChannelApi.CreateChannelRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ChannelApi.CreateChannelError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateChannel"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ChannelApi.CreateChannelError,
      },
      options,
    );
  }

  /**
   * Delete Channel
   *
   * @remarks
   * CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would
   * like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use
   * the service as normal. For more information, see CloudTrail Lake availability change. Deletes a
   * channel.
   *
   * @returns Success
   *
   * @throws {@link ChannelApi.DeleteChannelError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteChannel(
    request: ChannelApi.DeleteChannelRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ChannelApi.DeleteChannelError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteChannel"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteChannelSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ChannelApi.DeleteChannelError,
      },
      options,
    );
  }

  /**
   * Get Channel
   *
   * @remarks
   * CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would
   * like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use
   * the service as normal. For more information, see CloudTrail Lake availability change. Returns
   * information about a specific channel.
   *
   * @returns Success
   *
   * @throws {@link ChannelApi.GetChannelError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getChannel(
    request: ChannelApi.GetChannelRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ChannelApi.GetChannelError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetChannel"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetChannelSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ChannelApi.GetChannelError,
      },
      options,
    );
  }

  /**
   * List Channels
   *
   * @remarks
   * CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would
   * like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use
   * the service as normal. For more information, see CloudTrail Lake availability change. Lists the
   * channels in the current account, and their source names.
   *
   * @returns Success
   *
   * @throws {@link ChannelApi.ListChannelsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listChannels(
    request: ChannelApi.ListChannelsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ChannelApi.ListChannelsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListChannels"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListChannelsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ChannelApi.ListChannelsError,
      },
      options,
    );
  }

  /**
   * Update Channel
   *
   * @remarks
   * CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would
   * like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use
   * the service as normal. For more information, see CloudTrail Lake availability change. Updates a
   * channel specified by a required channel ARN or UUID.
   *
   * @returns Success
   *
   * @throws {@link ChannelApi.UpdateChannelError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateChannel(
    request: ChannelApi.UpdateChannelRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ChannelApi.UpdateChannelError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateChannel"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateChannelSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ChannelApi.UpdateChannelError,
      },
      options,
    );
  }
}

export namespace ChannelApi {
  export type CreateChannelRequestParams = {
    xAmzTarget: XAmzTarget;
  };

  export class CreateChannelError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateChannelError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DeleteChannelRequestParams = {
    xAmzTarget: XAmzTargetDeleteChannel;
  };

  export class DeleteChannelError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteChannelError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GetChannelRequestParams = {
    xAmzTarget: XAmzTargetGetChannel;
  };

  export class GetChannelError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetChannelError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ListChannelsRequestParams = {
    xAmzTarget: XAmzTargetListChannels;
  };

  export class ListChannelsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListChannelsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateChannelRequestParams = {
    xAmzTarget: XAmzTargetUpdateChannel;
  };

  export class UpdateChannelError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateChannelError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }
}
