<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 24 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudtrail`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deregisterOrganizationDelegatedAdmin

- **Signature**: `deregisterOrganizationDelegatedAdmin(request: Operations.DeregisterOrganizationDelegatedAdminRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DeregisterOrganizationDelegatedAdminError>`
- **Wire**: `POST /#DeregisterOrganizationDelegatedAdmin`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `Operations.DeregisterOrganizationDelegatedAdminError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"error409"` [409] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeregisterOrganizationDelegatedAdminRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeregisterOrganizationDelegatedAdmin` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeregisterOrganizationDelegatedAdmin` | `xAmzTargetDeregisterOrganizationDelegatedAdminSchema` | `src/models/xamz-target-deregister-organization-delegated-admin.ts` |

### disableFederation

- **Signature**: `disableFederation(request: Operations.DisableFederationRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DisableFederationError>`
- **Wire**: `POST /#DisableFederation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `Operations.DisableFederationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DisableFederationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDisableFederation` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDisableFederation` | `xAmzTargetDisableFederationSchema` | `src/models/xamz-target-disable-federation.ts` |

### enableFederation

- **Signature**: `enableFederation(request: Operations.EnableFederationRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.EnableFederationError>`
- **Wire**: `POST /#EnableFederation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `Operations.EnableFederationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.EnableFederationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetEnableFederation` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetEnableFederation` | `xAmzTargetEnableFederationSchema` | `src/models/xamz-target-enable-federation.ts` |

### getEventConfiguration

- **Signature**: `getEventConfiguration(request: Operations.GetEventConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetEventConfigurationError>`
- **Wire**: `POST /#GetEventConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `Operations.GetEventConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetEventConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetEventConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetEventConfiguration` | `xAmzTargetGetEventConfigurationSchema` | `src/models/xamz-target-get-event-configuration.ts` |

### getEventSelectors

- **Signature**: `getEventSelectors(request: Operations.GetEventSelectorsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetEventSelectorsError>`
- **Wire**: `POST /#GetEventSelectors`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `Operations.GetEventSelectorsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetEventSelectorsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetEventSelectors` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetEventSelectors` | `xAmzTargetGetEventSelectorsSchema` | `src/models/xamz-target-get-event-selectors.ts` |

### getInsightSelectors

- **Signature**: `getInsightSelectors(request: Operations.GetInsightSelectorsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetInsightSelectorsError>`
- **Wire**: `POST /#GetInsightSelectors`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `Operations.GetInsightSelectorsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error403"` [403] no body · `"error429"` [429] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetInsightSelectorsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetInsightSelectors` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetInsightSelectors` | `xAmzTargetGetInsightSelectorsSchema` | `src/models/xamz-target-get-insight-selectors.ts` |

### getQueryResults

- **Signature**: `getQueryResults(request: Operations.GetQueryResultsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetQueryResultsError>`
- **Wire**: `POST /#GetQueryResults`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `Operations.GetQueryResultsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetQueryResultsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetQueryResults` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetQueryResults` | `xAmzTargetGetQueryResultsSchema` | `src/models/xamz-target-get-query-results.ts` |

### getTrailStatus

- **Signature**: `getTrailStatus(request: Operations.GetTrailStatusRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetTrailStatusError>`
- **Wire**: `POST /#GetTrailStatus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `Operations.GetTrailStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetTrailStatusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetTrailStatus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetTrailStatus` | `xAmzTargetGetTrailStatusSchema` | `src/models/xamz-target-get-trail-status.ts` |

### listImportFailures

- **Signature**: `listImportFailures(request: Operations.ListImportFailuresRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListImportFailuresError>`
- **Wire**: `POST /#ListImportFailures`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `Operations.ListImportFailuresError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListImportFailuresRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListImportFailures` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListImportFailures` | `xAmzTargetListImportFailuresSchema` | `src/models/xamz-target-list-import-failures.ts` |

### listInsightsData

- **Signature**: `listInsightsData(request: Operations.ListInsightsDataRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListInsightsDataError>`
- **Wire**: `POST /#ListInsightsData`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `Operations.ListInsightsDataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListInsightsDataRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListInsightsData` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListInsightsData` | `xAmzTargetListInsightsDataSchema` | `src/models/xamz-target-list-insights-data.ts` |

### listInsightsMetricData

- **Signature**: `listInsightsMetricData(request: Operations.ListInsightsMetricDataRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListInsightsMetricDataError>`
- **Wire**: `POST /#ListInsightsMetricData`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `Operations.ListInsightsMetricDataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListInsightsMetricDataRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListInsightsMetricData` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListInsightsMetricData` | `xAmzTargetListInsightsMetricDataSchema` | `src/models/xamz-target-list-insights-metric-data.ts` |

### listPublicKeys

- **Signature**: `listPublicKeys(request: Operations.ListPublicKeysRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListPublicKeysError>`
- **Wire**: `POST /#ListPublicKeys`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `Operations.ListPublicKeysError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListPublicKeysRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListPublicKeys` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListPublicKeys` | `xAmzTargetListPublicKeysSchema` | `src/models/xamz-target-list-public-keys.ts` |

### lookupEvents2

- **Signature**: `lookupEvents2(request: Operations.LookupEvents2Request, options?: RequestOptions): ApiPromise<undefined, Operations.LookupEvents2Error>`
- **Wire**: `POST /#LookupEvents`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `Operations.LookupEvents2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.LookupEvents2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsCloudTrailEventsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsCloudTrailEventsApi` | `xAmzTargetAwsCloudTrailEventsApiSchema` | `src/models/xamz-target-aws-cloud-trail-events-api.ts` |

### putAuditEvents

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putAuditEvents(request: Operations.PutAuditEventsRequestParams, options?: RequestOptions): ApiPromise<PutAuditEventsResponse, Operations.PutAuditEventsError>`
- **Wire**: `POST /PutAuditEvents`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PutAuditEventsResponse`
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `Operations.PutAuditEventsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"channelInsufficientPermission"` [400] `ChannelInsufficientPermission` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutAuditEventsRequestParams` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `channelArn` | `query` | `string` | yes |
| `externalId` | `query` | `string` | no |
| `body` | `body` | `PutAuditEventsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PutAuditEventsRequest` | `putAuditEventsRequestSchema` | `src/models/put-audit-events-request.ts` |
| `PutAuditEventsResponse` | `putAuditEventsResponseSchema` | `src/models/put-audit-events-response.ts` |
| `ChannelInsufficientPermission` | `channelInsufficientPermissionSchema` | `src/models/channel-insufficient-permission.ts` |

### putEventConfiguration

- **Signature**: `putEventConfiguration(request: Operations.PutEventConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.PutEventConfigurationError>`
- **Wire**: `POST /#PutEventConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `Operations.PutEventConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"error403"` [403] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutEventConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutEventConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutEventConfiguration` | `xAmzTargetPutEventConfigurationSchema` | `src/models/xamz-target-put-event-configuration.ts` |

### putEventSelectors

- **Signature**: `putEventSelectors(request: Operations.PutEventSelectorsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.PutEventSelectorsError>`
- **Wire**: `POST /#PutEventSelectors`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `Operations.PutEventSelectorsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"error403"` [403] no body · `"error429"` [429] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutEventSelectorsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutEventSelectors` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutEventSelectors` | `xAmzTargetPutEventSelectorsSchema` | `src/models/xamz-target-put-event-selectors.ts` |

### putInsightSelectors

- **Signature**: `putInsightSelectors(request: Operations.PutInsightSelectorsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.PutInsightSelectorsError>`
- **Wire**: `POST /#PutInsightSelectors`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `Operations.PutInsightSelectorsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutInsightSelectorsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutInsightSelectors` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutInsightSelectors` | `xAmzTargetPutInsightSelectorsSchema` | `src/models/xamz-target-put-insight-selectors.ts` |

### registerOrganizationDelegatedAdmin

- **Signature**: `registerOrganizationDelegatedAdmin(request: Operations.RegisterOrganizationDelegatedAdminRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.RegisterOrganizationDelegatedAdminError>`
- **Wire**: `POST /#RegisterOrganizationDelegatedAdmin`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `Operations.RegisterOrganizationDelegatedAdminError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"error409"` [409] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RegisterOrganizationDelegatedAdminRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRegisterOrganizationDelegatedAdmin` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRegisterOrganizationDelegatedAdmin` | `xAmzTargetRegisterOrganizationDelegatedAdminSchema` | `src/models/xamz-target-register-organization-delegated-admin.ts` |

### searchSampleQueries

- **Signature**: `searchSampleQueries(request: Operations.SearchSampleQueriesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.SearchSampleQueriesError>`
- **Wire**: `POST /#SearchSampleQueries`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `Operations.SearchSampleQueriesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SearchSampleQueriesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetSearchSampleQueries` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetSearchSampleQueries` | `xAmzTargetSearchSampleQueriesSchema` | `src/models/xamz-target-search-sample-queries.ts` |

### startDashboardRefresh

- **Signature**: `startDashboardRefresh(request: Operations.StartDashboardRefreshRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.StartDashboardRefreshError>`
- **Wire**: `POST /#StartDashboardRefresh`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `Operations.StartDashboardRefreshError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartDashboardRefreshRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartDashboardRefresh` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartDashboardRefresh` | `xAmzTargetStartDashboardRefreshSchema` | `src/models/xamz-target-start-dashboard-refresh.ts` |

### startEventDataStoreIngestion

- **Signature**: `startEventDataStoreIngestion(request: Operations.StartEventDataStoreIngestionRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.StartEventDataStoreIngestionError>`
- **Wire**: `POST /#StartEventDataStoreIngestion`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `Operations.StartEventDataStoreIngestionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartEventDataStoreIngestionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartEventDataStoreIngestion` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartEventDataStoreIngestion` | `xAmzTargetStartEventDataStoreIngestionSchema` | `src/models/xamz-target-start-event-data-store-ingestion.ts` |

### startLogging

- **Signature**: `startLogging(request: Operations.StartLoggingRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.StartLoggingError>`
- **Wire**: `POST /#StartLogging`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `Operations.StartLoggingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"error403"` [403] no body · `"error429"` [429] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartLoggingRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartLogging` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartLogging` | `xAmzTargetStartLoggingSchema` | `src/models/xamz-target-start-logging.ts` |

### stopEventDataStoreIngestion

- **Signature**: `stopEventDataStoreIngestion(request: Operations.StopEventDataStoreIngestionRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.StopEventDataStoreIngestionError>`
- **Wire**: `POST /#StopEventDataStoreIngestion`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `Operations.StopEventDataStoreIngestionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StopEventDataStoreIngestionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStopEventDataStoreIngestion` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStopEventDataStoreIngestion` | `xAmzTargetStopEventDataStoreIngestionSchema` | `src/models/xamz-target-stop-event-data-store-ingestion.ts` |

### stopLogging

- **Signature**: `stopLogging(request: Operations.StopLoggingRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.StopLoggingError>`
- **Wire**: `POST /#StopLogging`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `Operations.StopLoggingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"error403"` [403] no body · `"error429"` [429] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StopLoggingRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStopLogging` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStopLogging` | `xAmzTargetStopLoggingSchema` | `src/models/xamz-target-stop-logging.ts` |

