<!-- Generated file — do not edit; regenerated with the SDK. -->

# Trails — operations

Accessor: `client.trails` · Source: `src/resources/trails.ts` · 6 operations · Request and error types: namespace `Trails`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudtrail`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createTrail

- **Signature**: `createTrail(request: Trails.CreateTrailRequestParams, options?: RequestOptions): ApiPromise<undefined, Trails.CreateTrailError>`
- **Wire**: `POST /#CreateTrail`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `Trails.CreateTrailError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Trails.CreateTrailRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsCloudTrailTrailsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsCloudTrailTrailsApi` | `xAmzTargetAwsCloudTrailTrailsApiSchema` | `src/models/xamz-target-aws-cloud-trail-trails-api.ts` |

### deleteTrail

- **Signature**: `deleteTrail(request: Trails.DeleteTrailRequestParams, options?: RequestOptions): ApiPromise<undefined, Trails.DeleteTrailError>`
- **Wire**: `POST /#DeleteTrail`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `Trails.DeleteTrailError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"error403"` [403] no body · `"error429"` [429] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Trails.DeleteTrailRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteTrail` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteTrail` | `xAmzTargetDeleteTrailSchema` | `src/models/xamz-target-delete-trail.ts` |

### describeTrails

- **Signature**: `describeTrails(request: Trails.DescribeTrailsRequestParams, options?: RequestOptions): ApiPromise<undefined, Trails.DescribeTrailsError>`
- **Wire**: `POST /#DescribeTrails`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `Trails.DescribeTrailsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Trails.DescribeTrailsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeTrails` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeTrails` | `xAmzTargetDescribeTrailsSchema` | `src/models/xamz-target-describe-trails.ts` |

### getTrail

- **Signature**: `getTrail(request: Trails.GetTrailRequestParams, options?: RequestOptions): ApiPromise<undefined, Trails.GetTrailError>`
- **Wire**: `POST /#GetTrail`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `Trails.GetTrailError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Trails.GetTrailRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetTrail` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetTrail` | `xAmzTargetGetTrailSchema` | `src/models/xamz-target-get-trail.ts` |

### listTrails

- **Signature**: `listTrails(request: Trails.ListTrailsRequestParams, options?: RequestOptions): ApiPromise<undefined, Trails.ListTrailsError>`
- **Wire**: `POST /#ListTrails`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `Trails.ListTrailsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Trails.ListTrailsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListTrails` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListTrails` | `xAmzTargetListTrailsSchema` | `src/models/xamz-target-list-trails.ts` |

### updateTrail

- **Signature**: `updateTrail(request: Trails.UpdateTrailRequestParams, options?: RequestOptions): ApiPromise<undefined, Trails.UpdateTrailError>`
- **Wire**: `POST /#UpdateTrail`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `Trails.UpdateTrailError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Trails.UpdateTrailRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateTrail` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateTrail` | `xAmzTargetUpdateTrailSchema` | `src/models/xamz-target-update-trail.ts` |

