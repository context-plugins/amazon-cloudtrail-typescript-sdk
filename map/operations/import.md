<!-- Generated file — do not edit; regenerated with the SDK. -->

# Import — operations

Accessor: `client.import` · Source: `src/resources/import.ts` · 4 operations · Request and error types: namespace `Import`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudtrail`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getImport

- **Signature**: `getImport(request: Import.GetImportRequestParams, options?: RequestOptions): ApiPromise<undefined, Import.GetImportError>`
- **Wire**: `POST /#GetImport`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `Import.GetImportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Import.GetImportRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsCloudTrailImportApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsCloudTrailImportApi` | `xAmzTargetAwsCloudTrailImportApiSchema` | `src/models/xamz-target-aws-cloud-trail-import-api.ts` |

### listImports

- **Signature**: `listImports(request: Import.ListImportsRequestParams, options?: RequestOptions): ApiPromise<undefined, Import.ListImportsError>`
- **Wire**: `POST /#ListImports`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `Import.ListImportsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Import.ListImportsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListImports` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListImports` | `xAmzTargetListImportsSchema` | `src/models/xamz-target-list-imports.ts` |

### startImport

- **Signature**: `startImport(request: Import.StartImportRequestParams, options?: RequestOptions): ApiPromise<undefined, Import.StartImportError>`
- **Wire**: `POST /#StartImport`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `Import.StartImportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Import.StartImportRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartImport` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartImport` | `xAmzTargetStartImportSchema` | `src/models/xamz-target-start-import.ts` |

### stopImport

- **Signature**: `stopImport(request: Import.StopImportRequestParams, options?: RequestOptions): ApiPromise<undefined, Import.StopImportError>`
- **Wire**: `POST /#StopImport`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `Import.StopImportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Import.StopImportRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStopImport` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStopImport` | `xAmzTargetStopImportSchema` | `src/models/xamz-target-stop-import.ts` |

