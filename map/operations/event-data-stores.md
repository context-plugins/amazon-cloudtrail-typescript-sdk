<!-- Generated file — do not edit; regenerated with the SDK. -->

# EventDataStores — operations

Accessor: `client.eventDataStores` · Source: `src/resources/event-data-stores.ts` · 6 operations · Request and error types: namespace `EventDataStores`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudtrail`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createEventDataStore

- **Signature**: `createEventDataStore(request: EventDataStores.CreateEventDataStoreRequestParams, options?: RequestOptions): ApiPromise<undefined, EventDataStores.CreateEventDataStoreError>`
- **Wire**: `POST /#CreateEventDataStore`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `EventDataStores.CreateEventDataStoreError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EventDataStores.CreateEventDataStoreRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsCloudTrailEventDataStoresApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsCloudTrailEventDataStoresApi` | `xAmzTargetAwsCloudTrailEventDataStoresApiSchema` | `src/models/xamz-target-aws-cloud-trail-event-data-stores-api.ts` |

### deleteEventDataStore

- **Signature**: `deleteEventDataStore(request: EventDataStores.DeleteEventDataStoreRequestParams, options?: RequestOptions): ApiPromise<undefined, EventDataStores.DeleteEventDataStoreError>`
- **Wire**: `POST /#DeleteEventDataStore`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `EventDataStores.DeleteEventDataStoreError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EventDataStores.DeleteEventDataStoreRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteEventDataStore` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteEventDataStore` | `xAmzTargetDeleteEventDataStoreSchema` | `src/models/xamz-target-delete-event-data-store.ts` |

### getEventDataStore

- **Signature**: `getEventDataStore(request: EventDataStores.GetEventDataStoreRequestParams, options?: RequestOptions): ApiPromise<undefined, EventDataStores.GetEventDataStoreError>`
- **Wire**: `POST /#GetEventDataStore`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `EventDataStores.GetEventDataStoreError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EventDataStores.GetEventDataStoreRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetEventDataStore` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetEventDataStore` | `xAmzTargetGetEventDataStoreSchema` | `src/models/xamz-target-get-event-data-store.ts` |

### listEventDataStores

- **Signature**: `listEventDataStores(request: EventDataStores.ListEventDataStoresRequestParams, options?: RequestOptions): ApiPromise<undefined, EventDataStores.ListEventDataStoresError>`
- **Wire**: `POST /#ListEventDataStores`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `EventDataStores.ListEventDataStoresError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EventDataStores.ListEventDataStoresRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListEventDataStores` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListEventDataStores` | `xAmzTargetListEventDataStoresSchema` | `src/models/xamz-target-list-event-data-stores.ts` |

### restoreEventDataStore

- **Signature**: `restoreEventDataStore(request: EventDataStores.RestoreEventDataStoreRequestParams, options?: RequestOptions): ApiPromise<undefined, EventDataStores.RestoreEventDataStoreError>`
- **Wire**: `POST /#RestoreEventDataStore`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `EventDataStores.RestoreEventDataStoreError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EventDataStores.RestoreEventDataStoreRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRestoreEventDataStore` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRestoreEventDataStore` | `xAmzTargetRestoreEventDataStoreSchema` | `src/models/xamz-target-restore-event-data-store.ts` |

### updateEventDataStore

- **Signature**: `updateEventDataStore(request: EventDataStores.UpdateEventDataStoreRequestParams, options?: RequestOptions): ApiPromise<undefined, EventDataStores.UpdateEventDataStoreError>`
- **Wire**: `POST /#UpdateEventDataStore`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `EventDataStores.UpdateEventDataStoreError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"error403"` [403] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EventDataStores.UpdateEventDataStoreRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateEventDataStore` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateEventDataStore` | `xAmzTargetUpdateEventDataStoreSchema` | `src/models/xamz-target-update-event-data-store.ts` |

