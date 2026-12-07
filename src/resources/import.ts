import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsCloudTrailImportApiSchema,
  type XAmzTargetAwsCloudTrailImportApi,
} from "../models/xamz-target-aws-cloud-trail-import-api.js";
import {
  xAmzTargetListImportsSchema,
  type XAmzTargetListImports,
} from "../models/xamz-target-list-imports.js";
import {
  xAmzTargetStartImportSchema,
  type XAmzTargetStartImport,
} from "../models/xamz-target-start-import.js";
import { xAmzTargetStopImportSchema, type XAmzTargetStopImport } from "../models/xamz-target-stop-import.js";
import type { Servers } from "../servers.js";

export class Import {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Import
   *
   * @remarks
   * CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would
   * like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use
   * the service as normal. For more information, see CloudTrail Lake availability change. Returns
   * information about a specific import.
   *
   * @returns Success
   *
   * @throws {@link Import.GetImportError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getImport(
    request: Import.GetImportRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Import.GetImportError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetImport"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAwsCloudTrailImportApiSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Import.GetImportError,
      },
      options,
    );
  }

  /**
   * List Imports
   *
   * @remarks
   * CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would
   * like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use
   * the service as normal. For more information, see CloudTrail Lake availability change. Returns
   * information on all imports, or a select set of imports by ImportStatus or Destination.
   *
   * @returns Success
   *
   * @throws {@link Import.ListImportsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listImports(
    request: Import.ListImportsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Import.ListImportsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListImports"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListImportsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Import.ListImportsError,
      },
      options,
    );
  }

  /**
   * Start Import
   *
   * @remarks
   * CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would
   * like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use
   * the service as normal. For more information, see CloudTrail Lake availability change. Starts an
   * import of logged trail events from a source S3 bucket to a destination event data store. By
   * default, CloudTrail only imports events contained in the S3 bucket's CloudTrail prefix and the
   * prefixes inside the CloudTrail prefix, and does not check prefixes for other Amazon Web
   * Services services. If you want to import CloudTrail events contained in another prefix, you
   * must include the prefix in the S3LocationUri. For more considerations about importing trail
   * events, see Considerations for copying trail events in the CloudTrail User Guide. When you
   * start a new import, the Destinations and ImportSource parameters are required. Before starting
   * a new import, disable any access control lists (ACLs) attached to the source S3 bucket. For
   * more information about disabling ACLs, see Controlling ownership of objects and disabling ACLs
   * for your bucket. When you retry an import, the ImportID parameter is required. If th
   *
   * @returns Success
   *
   * @throws {@link Import.StartImportError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startImport(
    request: Import.StartImportRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Import.StartImportError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartImport"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStartImportSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Import.StartImportError,
      },
      options,
    );
  }

  /**
   * Stop Import
   *
   * @remarks
   * CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would
   * like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use
   * the service as normal. For more information, see CloudTrail Lake availability change. Stops a
   * specified import.
   *
   * @returns Success
   *
   * @throws {@link Import.StopImportError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  stopImport(
    request: Import.StopImportRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Import.StopImportError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StopImport"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStopImportSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Import.StopImportError,
      },
      options,
    );
  }
}

export namespace Import {
  export type GetImportRequestParams = {
    xAmzTarget: XAmzTargetAwsCloudTrailImportApi;
  };

  export class GetImportError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetImportError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListImportsRequestParams = {
    xAmzTarget: XAmzTargetListImports;
  };

  export class ListImportsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListImportsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StartImportRequestParams = {
    xAmzTarget: XAmzTargetStartImport;
  };

  export class StartImportError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartImportError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type StopImportRequestParams = {
    xAmzTarget: XAmzTargetStopImport;
  };

  export class StopImportError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StopImportError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
