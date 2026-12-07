<!-- Generated file — do not edit; regenerated with the SDK. -->

# Dashboard — operations

Accessor: `client.dashboard` · Source: `src/resources/dashboard.ts` · 5 operations · Request and error types: namespace `Dashboard`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudtrail`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDashboard

- **Signature**: `createDashboard(request: Dashboard.CreateDashboardRequestParams, options?: RequestOptions): ApiPromise<undefined, Dashboard.CreateDashboardError>`
- **Wire**: `POST /#CreateDashboard`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `Dashboard.CreateDashboardError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Dashboard.CreateDashboardRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsCloudTrailDashboardApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsCloudTrailDashboardApi` | `xAmzTargetAwsCloudTrailDashboardApiSchema` | `src/models/xamz-target-aws-cloud-trail-dashboard-api.ts` |

### deleteDashboard

- **Signature**: `deleteDashboard(request: Dashboard.DeleteDashboardRequestParams, options?: RequestOptions): ApiPromise<undefined, Dashboard.DeleteDashboardError>`
- **Wire**: `POST /#DeleteDashboard`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `Dashboard.DeleteDashboardError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Dashboard.DeleteDashboardRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteDashboard` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteDashboard` | `xAmzTargetDeleteDashboardSchema` | `src/models/xamz-target-delete-dashboard.ts` |

### getDashboard

- **Signature**: `getDashboard(request: Dashboard.GetDashboardRequestParams, options?: RequestOptions): ApiPromise<undefined, Dashboard.GetDashboardError>`
- **Wire**: `POST /#GetDashboard`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `Dashboard.GetDashboardError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Dashboard.GetDashboardRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetDashboard` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetDashboard` | `xAmzTargetGetDashboardSchema` | `src/models/xamz-target-get-dashboard.ts` |

### listDashboards

- **Signature**: `listDashboards(request: Dashboard.ListDashboardsRequestParams, options?: RequestOptions): ApiPromise<undefined, Dashboard.ListDashboardsError>`
- **Wire**: `POST /#ListDashboards`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `Dashboard.ListDashboardsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Dashboard.ListDashboardsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListDashboards` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListDashboards` | `xAmzTargetListDashboardsSchema` | `src/models/xamz-target-list-dashboards.ts` |

### updateDashboard

- **Signature**: `updateDashboard(request: Dashboard.UpdateDashboardRequestParams, options?: RequestOptions): ApiPromise<undefined, Dashboard.UpdateDashboardError>`
- **Wire**: `POST /#UpdateDashboard`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `Dashboard.UpdateDashboardError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Dashboard.UpdateDashboardRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateDashboard` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateDashboard` | `xAmzTargetUpdateDashboardSchema` | `src/models/xamz-target-update-dashboard.ts` |

