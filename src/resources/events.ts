import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsCloudTrailEventsApiSchema,
  type XAmzTargetAwsCloudTrailEventsApi,
} from "../models/xamz-target-aws-cloud-trail-events-api.js";
import type { Servers } from "../servers.js";

export class Events {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Lookup Events
   *
   * @remarks
   * Looks up management events or CloudTrail Insights events that are captured by CloudTrail. You
   * can look up events that occurred in a Region within the last 90 days. LookupEvents returns
   * recent Insights events for trails that enable Insights. To view Insights events for an event
   * data store, you can run queries on your Insights event data store, and you can also view the
   * Lake dashboard for Insights. Lookup supports the following attributes for management events:
   * Amazon Web Services access key Event ID Event name Event source Read only Resource name
   * Resource type User name Lookup supports the following attributes for Insights events: Event ID
   * Event name Event source All attributes are optional. The default number of results returned is
   * 50, with a maximum of 50 possible. The response includes a token that you can use to get the
   * next page of results. The rate of lookup requests is limited to two per second, per account,
   * per Region. If this limit is exceeded, a throttling error occurs.
   *
   * @returns Success
   *
   * @throws {@link Events.LookupEventsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  lookupEvents(
    request: Events.LookupEventsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Events.LookupEventsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#LookupEvents"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAwsCloudTrailEventsApiSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Events.LookupEventsError,
      },
      options,
    );
  }
}

export namespace Events {
  export type LookupEventsRequestParams = {
    xAmzTarget: XAmzTargetAwsCloudTrailEventsApi;
  };

  export class LookupEventsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<LookupEventsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
