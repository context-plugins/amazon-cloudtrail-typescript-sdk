<!-- Generated file — do not edit; regenerated with the SDK. -->

# QueryApi — operations

Accessor: `client.queryApi` · Source: `src/resources/query-api.ts` · 5 operations · Request and error types: namespace `QueryApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudtrail`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelQuery

- **Signature**: `cancelQuery(request: QueryApi.CancelQueryRequestParams, options?: RequestOptions): ApiPromise<undefined, QueryApi.CancelQueryError>`
- **Wire**: `POST /#CancelQuery`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `QueryApi.CancelQueryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `QueryApi.CancelQueryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsCloudTrailQueryApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsCloudTrailQueryApi` | `xAmzTargetAwsCloudTrailQueryApiSchema` | `src/models/xamz-target-aws-cloud-trail-query-api.ts` |

### describeQuery

- **Signature**: `describeQuery(request: QueryApi.DescribeQueryRequestParams, options?: RequestOptions): ApiPromise<undefined, QueryApi.DescribeQueryError>`
- **Wire**: `POST /#DescribeQuery`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `QueryApi.DescribeQueryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `QueryApi.DescribeQueryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeQuery` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeQuery` | `xAmzTargetDescribeQuerySchema` | `src/models/xamz-target-describe-query.ts` |

### generateQuery

- **Signature**: `generateQuery(request: QueryApi.GenerateQueryRequestParams, options?: RequestOptions): ApiPromise<undefined, QueryApi.GenerateQueryError>`
- **Wire**: `POST /#GenerateQuery`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `QueryApi.GenerateQueryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `QueryApi.GenerateQueryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGenerateQuery` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGenerateQuery` | `xAmzTargetGenerateQuerySchema` | `src/models/xamz-target-generate-query.ts` |

### listQueries

- **Signature**: `listQueries(request: QueryApi.ListQueriesRequestParams, options?: RequestOptions): ApiPromise<undefined, QueryApi.ListQueriesError>`
- **Wire**: `POST /#ListQueries`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `QueryApi.ListQueriesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `QueryApi.ListQueriesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListQueries` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListQueries` | `xAmzTargetListQueriesSchema` | `src/models/xamz-target-list-queries.ts` |

### startQuery

- **Signature**: `startQuery(request: QueryApi.StartQueryRequestParams, options?: RequestOptions): ApiPromise<undefined, QueryApi.StartQueryError>`
- **Wire**: `POST /#StartQuery`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `QueryApi.StartQueryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error403"` [403] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `QueryApi.StartQueryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartQuery` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartQuery` | `xAmzTargetStartQuerySchema` | `src/models/xamz-target-start-query.ts` |

