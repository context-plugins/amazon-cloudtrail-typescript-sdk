import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  channelInsufficientPermissionSchema,
  type ChannelInsufficientPermission,
} from "../models/channel-insufficient-permission.js";
import {
  putAuditEventsRequestSchema,
  type PutAuditEventsRequest,
} from "../models/put-audit-events-request.js";
import {
  putAuditEventsResponseSchema,
  type PutAuditEventsResponse,
} from "../models/put-audit-events-response.js";
import {
  xAmzTargetAwsCloudTrailEventsApiSchema,
  type XAmzTargetAwsCloudTrailEventsApi,
} from "../models/xamz-target-aws-cloud-trail-events-api.js";
import {
  xAmzTargetDeregisterOrganizationDelegatedAdminSchema,
  type XAmzTargetDeregisterOrganizationDelegatedAdmin,
} from "../models/xamz-target-deregister-organization-delegated-admin.js";
import {
  xAmzTargetDisableFederationSchema,
  type XAmzTargetDisableFederation,
} from "../models/xamz-target-disable-federation.js";
import {
  xAmzTargetEnableFederationSchema,
  type XAmzTargetEnableFederation,
} from "../models/xamz-target-enable-federation.js";
import {
  xAmzTargetGetEventConfigurationSchema,
  type XAmzTargetGetEventConfiguration,
} from "../models/xamz-target-get-event-configuration.js";
import {
  xAmzTargetGetEventSelectorsSchema,
  type XAmzTargetGetEventSelectors,
} from "../models/xamz-target-get-event-selectors.js";
import {
  xAmzTargetGetInsightSelectorsSchema,
  type XAmzTargetGetInsightSelectors,
} from "../models/xamz-target-get-insight-selectors.js";
import {
  xAmzTargetGetQueryResultsSchema,
  type XAmzTargetGetQueryResults,
} from "../models/xamz-target-get-query-results.js";
import {
  xAmzTargetGetTrailStatusSchema,
  type XAmzTargetGetTrailStatus,
} from "../models/xamz-target-get-trail-status.js";
import {
  xAmzTargetListImportFailuresSchema,
  type XAmzTargetListImportFailures,
} from "../models/xamz-target-list-import-failures.js";
import {
  xAmzTargetListInsightsDataSchema,
  type XAmzTargetListInsightsData,
} from "../models/xamz-target-list-insights-data.js";
import {
  xAmzTargetListInsightsMetricDataSchema,
  type XAmzTargetListInsightsMetricData,
} from "../models/xamz-target-list-insights-metric-data.js";
import {
  xAmzTargetListPublicKeysSchema,
  type XAmzTargetListPublicKeys,
} from "../models/xamz-target-list-public-keys.js";
import {
  xAmzTargetPutEventConfigurationSchema,
  type XAmzTargetPutEventConfiguration,
} from "../models/xamz-target-put-event-configuration.js";
import {
  xAmzTargetPutEventSelectorsSchema,
  type XAmzTargetPutEventSelectors,
} from "../models/xamz-target-put-event-selectors.js";
import {
  xAmzTargetPutInsightSelectorsSchema,
  type XAmzTargetPutInsightSelectors,
} from "../models/xamz-target-put-insight-selectors.js";
import {
  xAmzTargetRegisterOrganizationDelegatedAdminSchema,
  type XAmzTargetRegisterOrganizationDelegatedAdmin,
} from "../models/xamz-target-register-organization-delegated-admin.js";
import {
  xAmzTargetSearchSampleQueriesSchema,
  type XAmzTargetSearchSampleQueries,
} from "../models/xamz-target-search-sample-queries.js";
import {
  xAmzTargetStartDashboardRefreshSchema,
  type XAmzTargetStartDashboardRefresh,
} from "../models/xamz-target-start-dashboard-refresh.js";
import {
  xAmzTargetStartEventDataStoreIngestionSchema,
  type XAmzTargetStartEventDataStoreIngestion,
} from "../models/xamz-target-start-event-data-store-ingestion.js";
import {
  xAmzTargetStartLoggingSchema,
  type XAmzTargetStartLogging,
} from "../models/xamz-target-start-logging.js";
import {
  xAmzTargetStopEventDataStoreIngestionSchema,
  type XAmzTargetStopEventDataStoreIngestion,
} from "../models/xamz-target-stop-event-data-store-ingestion.js";
import {
  xAmzTargetStopLoggingSchema,
  type XAmzTargetStopLogging,
} from "../models/xamz-target-stop-logging.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Deregister Organization Delegated Admin
   *
   * @remarks
   * Removes CloudTrail delegated administrator permissions from a member account in an
   * organization.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeregisterOrganizationDelegatedAdminError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deregisterOrganizationDelegatedAdmin(
    request: Operations.DeregisterOrganizationDelegatedAdminRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DeregisterOrganizationDelegatedAdminError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeregisterOrganizationDelegatedAdmin"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeregisterOrganizationDelegatedAdminSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DeregisterOrganizationDelegatedAdminError,
      },
      options,
    );
  }

  /**
   * Disable Federation
   *
   * @remarks
   * CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would
   * like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use
   * the service as normal. For more information, see CloudTrail Lake availability change. Disables
   * Lake query federation on the specified event data store. When you disable federation,
   * CloudTrail disables the integration with Glue, Lake Formation, and Amazon Athena. After
   * disabling Lake query federation, you can no longer query your event data in Amazon Athena. No
   * CloudTrail Lake data is deleted when you disable federation and you can continue to run queries
   * in CloudTrail Lake.
   *
   * @returns Success
   *
   * @throws {@link Operations.DisableFederationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disableFederation(
    request: Operations.DisableFederationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DisableFederationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DisableFederation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDisableFederationSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DisableFederationError,
      },
      options,
    );
  }

  /**
   * Enable Federation
   *
   * @remarks
   * CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would
   * like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use
   * the service as normal. For more information, see CloudTrail Lake availability change. Enables
   * Lake query federation on the specified event data store. Federating an event data store lets
   * you view the metadata associated with the event data store in the Glue Data Catalog and run SQL
   * queries against your event data using Amazon Athena. The table metadata stored in the Glue Data
   * Catalog lets the Athena query engine know how to find, read, and process the data that you want
   * to query. When you enable Lake query federation, CloudTrail creates a managed database named
   * aws:cloudtrail (if the database doesn't already exist) and a managed federated table in the
   * Glue Data Catalog. The event data store ID is used for the table name. CloudTrail registers the
   * role ARN and event data store in Lake Formation, the service responsible for allowing
   * fine-grained access control of the federated resources in the Glue Data Catalog. For more
   * information about Lake query federation, see Federate an event data store.
   *
   * @returns Success
   *
   * @throws {@link Operations.EnableFederationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  enableFederation(
    request: Operations.EnableFederationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.EnableFederationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#EnableFederation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetEnableFederationSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.EnableFederationError,
      },
      options,
    );
  }

  /**
   * Get Event Configuration
   *
   * @remarks
   * Retrieves the current event configuration settings for the specified event data store or trail.
   * The response includes maximum event size configuration, the context key selectors configured
   * for the event data store, and any aggregation settings configured for the trail.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetEventConfigurationError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getEventConfiguration(
    request: Operations.GetEventConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetEventConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetEventConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetEventConfigurationSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetEventConfigurationError,
      },
      options,
    );
  }

  /**
   * Get Event Selectors
   *
   * @remarks
   * Describes the settings for the event selectors that you configured for your trail. The
   * information returned for your event selectors includes the following: If your event selector
   * includes read-only events, write-only events, or all events. This applies to management events,
   * data events, and network activity events. If your event selector includes management events. If
   * your event selector includes network activity events, the event sources for which you are
   * logging network activity events. If your event selector includes data events, the resources on
   * which you are logging data events. For more information about logging management, data, and
   * network activity events, see the following topics in the CloudTrail User Guide: Logging
   * management events Logging data events Logging network activity events
   *
   * @returns Success
   *
   * @throws {@link Operations.GetEventSelectorsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getEventSelectors(
    request: Operations.GetEventSelectorsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetEventSelectorsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetEventSelectors"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetEventSelectorsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetEventSelectorsError,
      },
      options,
    );
  }

  /**
   * Get Insight Selectors
   *
   * @remarks
   * Describes the settings for the Insights event selectors that you configured for your trail or
   * event data store. GetInsightSelectors shows if CloudTrail Insights logging is enabled and which
   * Insights types are configured with corresponding event categories. If you run
   * GetInsightSelectors on a trail or event data store that does not have Insights events enabled,
   * the operation throws the exception InsightNotEnabledException Specify either the EventDataStore
   * parameter to get Insights event selectors for an event data store, or the TrailName parameter
   * to the get Insights event selectors for a trail. You cannot specify these parameters together.
   * For more information, see Working with CloudTrail Insights in the CloudTrail User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetInsightSelectorsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getInsightSelectors(
    request: Operations.GetInsightSelectorsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetInsightSelectorsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetInsightSelectors"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetInsightSelectorsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetInsightSelectorsError,
      },
      options,
    );
  }

  /**
   * Get Query Results
   *
   * @remarks
   * CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would
   * like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use
   * the service as normal. For more information, see CloudTrail Lake availability change. Gets
   * event data results of a query. You must specify the QueryID value returned by the StartQuery
   * operation.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetQueryResultsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getQueryResults(
    request: Operations.GetQueryResultsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetQueryResultsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetQueryResults"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetQueryResultsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetQueryResultsError,
      },
      options,
    );
  }

  /**
   * Get Trail Status
   *
   * @remarks
   * Returns a JSON-formatted list of information about the specified trail. Fields include
   * information on delivery errors, Amazon SNS and Amazon S3 errors, and start and stop logging
   * times for each trail. This operation returns trail status from a single Region. To return trail
   * status from all Regions, you must call the operation on each Region.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetTrailStatusError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getTrailStatus(
    request: Operations.GetTrailStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetTrailStatusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetTrailStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetTrailStatusSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetTrailStatusError,
      },
      options,
    );
  }

  /**
   * List Import Failures
   *
   * @remarks
   * CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would
   * like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use
   * the service as normal. For more information, see CloudTrail Lake availability change. Returns a
   * list of failures for the specified import.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListImportFailuresError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listImportFailures(
    request: Operations.ListImportFailuresRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListImportFailuresError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListImportFailures"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListImportFailuresSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListImportFailuresError,
      },
      options,
    );
  }

  /**
   * List Insights Data
   *
   * @remarks
   * Returns Insights events generated on a trail that logs data events. You can list Insights
   * events that occurred in a Region within the last 90 days. ListInsightsData supports the
   * following Dimensions for Insights events: Event ID Event name Event source All dimensions are
   * optional. The default number of results returned is 50, with a maximum of 50 possible. The
   * response includes a token that you can use to get the next page of results. The rate of
   * ListInsightsData requests is limited to two per second, per account, per Region. If this limit
   * is exceeded, a throttling error occurs. For data event Insights on organization trails, only
   * the management account and delegated administrator accounts can call ListInsightsData. For
   * these callers, the API returns Insights events only for the caller's own account. Member
   * accounts cannot call this API on organization trails.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListInsightsDataError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listInsightsData(
    request: Operations.ListInsightsDataRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListInsightsDataError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListInsightsData"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListInsightsDataSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListInsightsDataError,
      },
      options,
    );
  }

  /**
   * List Insights Metric Data
   *
   * @remarks
   * Returns Insights metrics data for trails that have enabled Insights. The request must include
   * the EventSource, EventName, and InsightType parameters. If the InsightType is set to
   * ApiErrorRateInsight, the request must also include the ErrorCode parameter. The following are
   * the available time periods for ListInsightsMetricData. Each cutoff is inclusive. Data points
   * with a period of 60 seconds (1-minute) are available for 15 days. Data points with a period of
   * 300 seconds (5-minute) are available for 63 days. Data points with a period of 3600 seconds (1
   * hour) are available for 90 days. To use ListInsightsMetricData operation, you must have the
   * following permissions: If ListInsightsMetricData is invoked with TrailName parameter, access to
   * the ListInsightsMetricData API operation is linked to the cloudtrail:LookupEvents action and
   * cloudtrail:ListInsightsData. To use this operation, you must have permissions to perform the
   * cloudtrail:LookupEvents and cloudtrail:ListInsightsData action on the specific trail. If
   * ListInsightsMetricData is invoked without TrailName parameter, access to the
   * ListInsightsMetricData API operation is linked to the cloudtrail:LookupEvents action only. To
   * use this o
   *
   * @returns Success
   *
   * @throws {@link Operations.ListInsightsMetricDataError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listInsightsMetricData(
    request: Operations.ListInsightsMetricDataRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListInsightsMetricDataError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListInsightsMetricData"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListInsightsMetricDataSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListInsightsMetricDataError,
      },
      options,
    );
  }

  /**
   * List Public Keys
   *
   * @remarks
   * Returns all public keys whose private keys were used to sign the digest files within the
   * specified time range. The public key is needed to validate digest files that were signed with
   * its corresponding private key. CloudTrail uses different private and public key pairs per
   * Region. Each digest file is signed with a private key unique to its Region. When you validate a
   * digest file from a specific Region, you must look in the same Region for its corresponding
   * public key.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListPublicKeysError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listPublicKeys(
    request: Operations.ListPublicKeysRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListPublicKeysError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListPublicKeys"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListPublicKeysSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListPublicKeysError,
      },
      options,
    );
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
   * @throws {@link Operations.LookupEvents2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  lookupEvents2(
    request: Operations.LookupEvents2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.LookupEvents2Error> {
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
        errorFactory: Operations.LookupEvents2Error,
      },
      options,
    );
  }

  /**
   * Put Audit Events
   *
   * @remarks
   * Ingests your application events into CloudTrail Lake. A required parameter, auditEvents,
   * accepts the JSON records (also called payload) of events that you want CloudTrail to ingest.
   * You can add up to 100 of these events (or up to 1 MB) per PutAuditEvents request.
   *
   * @returns Success
   *
   * @throws {@link Operations.PutAuditEventsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putAuditEvents(
    request: Operations.PutAuditEventsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<PutAuditEventsResponse, Operations.PutAuditEventsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/PutAuditEvents"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "channelArn", value: request.channelArn, schema: s.string() },
          { name: "externalId", value: request.externalId, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => putAuditEventsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: putAuditEventsResponseSchema },
        errorFactory: Operations.PutAuditEventsError,
      },
      options,
    );
  }

  /**
   * Put Event Configuration
   *
   * @remarks
   * Updates the event configuration settings for the specified event data store or trail. This
   * operation supports updating the maximum event size, adding or modifying context key selectors
   * for event data store, and configuring aggregation settings for the trail.
   *
   * @returns Success
   *
   * @throws {@link Operations.PutEventConfigurationError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putEventConfiguration(
    request: Operations.PutEventConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.PutEventConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutEventConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutEventConfigurationSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.PutEventConfigurationError,
      },
      options,
    );
  }

  /**
   * Put Event Selectors
   *
   * @remarks
   * Configures event selectors (also referred to as basic event selectors) or advanced event
   * selectors for your trail. You can use either AdvancedEventSelectors or EventSelectors, but not
   * both. If you apply AdvancedEventSelectors to a trail, any existing EventSelectors are
   * overwritten. You can use AdvancedEventSelectors to log management events, data events for all
   * resource types, and network activity events. You can use EventSelectors to log management
   * events and data events for the following resource types: AWS::DynamoDB::Table
   * AWS::Lambda::Function AWS::S3::Object You can't use EventSelectors to log network activity
   * events. If you want your trail to log Insights events, be sure the event selector or advanced
   * event selector enables logging of the Insights event types you want configured for your trail.
   * For more information about logging Insights events, see Working with CloudTrail Insights in the
   * CloudTrail User Guide. By default, trails created without specific event selectors are
   * configured to log all read and write management events, and no data events or network activity
   * events. When an event occurs in your account, CloudTrail evaluates the event selectors or
   * advanced event selec
   *
   * @returns Success
   *
   * @throws {@link Operations.PutEventSelectorsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putEventSelectors(
    request: Operations.PutEventSelectorsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.PutEventSelectorsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutEventSelectors"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutEventSelectorsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.PutEventSelectorsError,
      },
      options,
    );
  }

  /**
   * Put Insight Selectors
   *
   * @remarks
   * Lets you enable Insights event logging on specific event categories by specifying the Insights
   * selectors that you want to enable on an existing trail or event data store. You also use
   * PutInsightSelectors to turn off Insights event logging, by passing an empty list of Insights
   * types. The valid Insights event types are ApiErrorRateInsight and ApiCallRateInsight, and valid
   * EventCategories are Management and Data. Insights on data events are not supported on event
   * data stores. For event data stores, you can only enable Insights on management events. To
   * enable Insights on an event data store, you must specify the ARNs (or ID suffix of the ARNs)
   * for the source event data store (EventDataStore) and the destination event data store
   * (InsightsDestination). The source event data store logs management events and enables Insights.
   * The destination event data store logs Insights events based upon the management event activity
   * of the source event data store. The source and destination event data stores must belong to the
   * same Amazon Web Services account. To log Insights events for a trail, you must specify the name
   * (TrailName) of the CloudTrail trail for which you want to change or add Insights se
   *
   * @returns Success
   *
   * @throws {@link Operations.PutInsightSelectorsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putInsightSelectors(
    request: Operations.PutInsightSelectorsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.PutInsightSelectorsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutInsightSelectors"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutInsightSelectorsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.PutInsightSelectorsError,
      },
      options,
    );
  }

  /**
   * Register Organization Delegated Admin
   *
   * @remarks
   * Registers an organization’s member account as the CloudTrail delegated administrator.
   *
   * @returns Success
   *
   * @throws {@link Operations.RegisterOrganizationDelegatedAdminError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  registerOrganizationDelegatedAdmin(
    request: Operations.RegisterOrganizationDelegatedAdminRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.RegisterOrganizationDelegatedAdminError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#RegisterOrganizationDelegatedAdmin"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetRegisterOrganizationDelegatedAdminSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.RegisterOrganizationDelegatedAdminError,
      },
      options,
    );
  }

  /**
   * Search Sample Queries
   *
   * @remarks
   * CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would
   * like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use
   * the service as normal. For more information, see CloudTrail Lake availability change. Searches
   * sample queries and returns a list of sample queries that are sorted by relevance. To search for
   * sample queries, provide a natural language SearchPhrase in English.
   *
   * @returns Success
   *
   * @throws {@link Operations.SearchSampleQueriesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  searchSampleQueries(
    request: Operations.SearchSampleQueriesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.SearchSampleQueriesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#SearchSampleQueries"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSearchSampleQueriesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.SearchSampleQueriesError,
      },
      options,
    );
  }

  /**
   * Start Dashboard Refresh
   *
   * @remarks
   * CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would
   * like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use
   * the service as normal. For more information, see CloudTrail Lake availability change. Starts a
   * refresh of the specified dashboard. Each time a dashboard is refreshed, CloudTrail runs queries
   * to populate the dashboard's widgets. CloudTrail must be granted permissions to run the
   * StartQuery operation on your behalf. To provide permissions, run the PutResourcePolicy
   * operation to attach a resource-based policy to each event data store. For more information, see
   * Example: Allow CloudTrail to run queries to populate a dashboard in the CloudTrail User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.StartDashboardRefreshError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startDashboardRefresh(
    request: Operations.StartDashboardRefreshRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.StartDashboardRefreshError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartDashboardRefresh"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStartDashboardRefreshSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.StartDashboardRefreshError,
      },
      options,
    );
  }

  /**
   * Start Event Data Store Ingestion
   *
   * @remarks
   * CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would
   * like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use
   * the service as normal. For more information, see CloudTrail Lake availability change. Starts
   * the ingestion of live events on an event data store specified as either an ARN or the ID
   * portion of the ARN. To start ingestion, the event data store Status must be STOPPED_INGESTION
   * and the eventCategory must be Management, Data, NetworkActivity, or ConfigurationItem.
   *
   * @returns Success
   *
   * @throws {@link Operations.StartEventDataStoreIngestionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startEventDataStoreIngestion(
    request: Operations.StartEventDataStoreIngestionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.StartEventDataStoreIngestionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartEventDataStoreIngestion"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetStartEventDataStoreIngestionSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.StartEventDataStoreIngestionError,
      },
      options,
    );
  }

  /**
   * Start Logging
   *
   * @remarks
   * Starts the recording of Amazon Web Services API calls and log file delivery for a trail. For a
   * trail that is enabled in all Regions, this operation must be called from the Region in which
   * the trail was created. This operation cannot be called on the shadow trails (replicated trails
   * in other Regions) of a trail that is enabled in all Regions.
   *
   * @returns Success
   *
   * @throws {@link Operations.StartLoggingError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startLogging(
    request: Operations.StartLoggingRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.StartLoggingError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartLogging"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStartLoggingSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.StartLoggingError,
      },
      options,
    );
  }

  /**
   * Stop Event Data Store Ingestion
   *
   * @remarks
   * CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would
   * like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use
   * the service as normal. For more information, see CloudTrail Lake availability change. Stops the
   * ingestion of live events on an event data store specified as either an ARN or the ID portion of
   * the ARN. To stop ingestion, the event data store Status must be ENABLED and the eventCategory
   * must be Management, Data, NetworkActivity, or ConfigurationItem.
   *
   * @returns Success
   *
   * @throws {@link Operations.StopEventDataStoreIngestionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  stopEventDataStoreIngestion(
    request: Operations.StopEventDataStoreIngestionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.StopEventDataStoreIngestionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StopEventDataStoreIngestion"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetStopEventDataStoreIngestionSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.StopEventDataStoreIngestionError,
      },
      options,
    );
  }

  /**
   * Stop Logging
   *
   * @remarks
   * Suspends the recording of Amazon Web Services API calls and log file delivery for the specified
   * trail. Under most circumstances, there is no need to use this action. You can update a trail
   * without stopping it first. This action is the only way to stop recording. For a trail enabled
   * in all Regions, this operation must be called from the Region in which the trail was created,
   * or an InvalidHomeRegionException will occur. This operation cannot be called on the shadow
   * trails (replicated trails in other Regions) of a trail enabled in all Regions.
   *
   * @returns Success
   *
   * @throws {@link Operations.StopLoggingError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudtrailError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  stopLogging(
    request: Operations.StopLoggingRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.StopLoggingError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StopLogging"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStopLoggingSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.StopLoggingError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type DeregisterOrganizationDelegatedAdminRequestParams = {
    xAmzTarget: XAmzTargetDeregisterOrganizationDelegatedAdmin;
  };

  export class DeregisterOrganizationDelegatedAdminError extends ApiError {
    declare readonly payload:
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Declared<"error409", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeregisterOrganizationDelegatedAdminError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type DisableFederationRequestParams = {
    xAmzTarget: XAmzTargetDisableFederation;
  };

  export class DisableFederationError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisableFederationError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type EnableFederationRequestParams = {
    xAmzTarget: XAmzTargetEnableFederation;
  };

  export class EnableFederationError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<EnableFederationError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GetEventConfigurationRequestParams = {
    xAmzTarget: XAmzTargetGetEventConfiguration;
  };

  export class GetEventConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEventConfigurationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type GetEventSelectorsRequestParams = {
    xAmzTarget: XAmzTargetGetEventSelectors;
  };

  export class GetEventSelectorsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEventSelectorsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GetInsightSelectorsRequestParams = {
    xAmzTarget: XAmzTargetGetInsightSelectors;
  };

  export class GetInsightSelectorsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error429", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetInsightSelectorsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GetQueryResultsRequestParams = {
    xAmzTarget: XAmzTargetGetQueryResults;
  };

  export class GetQueryResultsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetQueryResultsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type GetTrailStatusRequestParams = {
    xAmzTarget: XAmzTargetGetTrailStatus;
  };

  export class GetTrailStatusError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetTrailStatusError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ListImportFailuresRequestParams = {
    xAmzTarget: XAmzTargetListImportFailures;
  };

  export class ListImportFailuresError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListImportFailuresError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListInsightsDataRequestParams = {
    xAmzTarget: XAmzTargetListInsightsData;
  };

  export class ListInsightsDataError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListInsightsDataError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListInsightsMetricDataRequestParams = {
    xAmzTarget: XAmzTargetListInsightsMetricData;
  };

  export class ListInsightsMetricDataError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListInsightsMetricDataError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListPublicKeysRequestParams = {
    xAmzTarget: XAmzTargetListPublicKeys;
  };

  export class ListPublicKeysError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListPublicKeysError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type LookupEvents2Request = {
    xAmzTarget: XAmzTargetAwsCloudTrailEventsApi;
  };

  export class LookupEvents2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<LookupEvents2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutAuditEventsRequestParams = {
    /** The ARN or ID (the ARN suffix) of a channel. */
    channelArn: string;
    /**
     * A unique identifier that is conditionally required when the channel's resource policy
     * includes an external ID. This value can be any string, such as a passphrase or account
     * number.
     */
    externalId?: string;
    body?: PutAuditEventsRequest;
  };

  export class PutAuditEventsError extends ApiError {
    declare readonly payload:
      | Declared<"channelInsufficientPermission", ChannelInsufficientPermission>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutAuditEventsError> = [
      {
        on: 400,
        kind: "channelInsufficientPermission",
        decode: { kind: "json", schema: channelInsufficientPermissionSchema },
      },
    ];
  }

  export type PutEventConfigurationRequestParams = {
    xAmzTarget: XAmzTargetPutEventConfiguration;
  };

  export class PutEventConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error403", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutEventConfigurationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type PutEventSelectorsRequestParams = {
    xAmzTarget: XAmzTargetPutEventSelectors;
  };

  export class PutEventSelectorsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error409", undefined>
      | Declared<"error403", undefined>
      | Declared<"error429", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutEventSelectorsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type PutInsightSelectorsRequestParams = {
    xAmzTarget: XAmzTargetPutInsightSelectors;
  };

  export class PutInsightSelectorsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error409", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutInsightSelectorsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type RegisterOrganizationDelegatedAdminRequestParams = {
    xAmzTarget: XAmzTargetRegisterOrganizationDelegatedAdmin;
  };

  export class RegisterOrganizationDelegatedAdminError extends ApiError {
    declare readonly payload:
      | Declared<"error404", undefined>
      | Declared<"error400", undefined>
      | Declared<"error409", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<RegisterOrganizationDelegatedAdminError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type SearchSampleQueriesRequestParams = {
    xAmzTarget: XAmzTargetSearchSampleQueries;
  };

  export class SearchSampleQueriesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<SearchSampleQueriesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StartDashboardRefreshRequestParams = {
    xAmzTarget: XAmzTargetStartDashboardRefresh;
  };

  export class StartDashboardRefreshError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartDashboardRefreshError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StartEventDataStoreIngestionRequestParams = {
    xAmzTarget: XAmzTargetStartEventDataStoreIngestion;
  };

  export class StartEventDataStoreIngestionError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartEventDataStoreIngestionError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type StartLoggingRequestParams = {
    xAmzTarget: XAmzTargetStartLogging;
  };

  export class StartLoggingError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error409", undefined>
      | Declared<"error403", undefined>
      | Declared<"error429", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartLoggingError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type StopEventDataStoreIngestionRequestParams = {
    xAmzTarget: XAmzTargetStopEventDataStoreIngestion;
  };

  export class StopEventDataStoreIngestionError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error403", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopEventDataStoreIngestionError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
    ];
  }

  export type StopLoggingRequestParams = {
    xAmzTarget: XAmzTargetStopLogging;
  };

  export class StopLoggingError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error409", undefined>
      | Declared<"error403", undefined>
      | Declared<"error429", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopLoggingError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }
}
