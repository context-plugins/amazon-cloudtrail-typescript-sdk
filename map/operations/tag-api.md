<!-- Generated file — do not edit; regenerated with the SDK. -->

# TagApi — operations

Accessor: `client.tagApi` · Source: `src/resources/tag-api.ts` · 3 operations · Request and error types: namespace `TagApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudtrail`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addTags

- **Signature**: `addTags(request: TagApi.AddTagsRequestParams, options?: RequestOptions): ApiPromise<undefined, TagApi.AddTagsError>`
- **Wire**: `POST /#AddTags`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `TagApi.AddTagsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error409"` [409] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TagApi.AddTagsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsCloudTrailTagApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsCloudTrailTagApi` | `xAmzTargetAwsCloudTrailTagApiSchema` | `src/models/xamz-target-aws-cloud-trail-tag-api.ts` |

### listTags

- **Signature**: `listTags(request: TagApi.ListTagsRequestParams, options?: RequestOptions): ApiPromise<undefined, TagApi.ListTagsError>`
- **Wire**: `POST /#ListTags`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `TagApi.ListTagsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TagApi.ListTagsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListTags` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListTags` | `xAmzTargetListTagsSchema` | `src/models/xamz-target-list-tags.ts` |

### removeTags

- **Signature**: `removeTags(request: TagApi.RemoveTagsRequestParams, options?: RequestOptions): ApiPromise<undefined, TagApi.RemoveTagsError>`
- **Wire**: `POST /#RemoveTags`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `TagApi.RemoveTagsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error409"` [409] no body · `"error403"` [403] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TagApi.RemoveTagsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRemoveTags` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRemoveTags` | `xAmzTargetRemoveTagsSchema` | `src/models/xamz-target-remove-tags.ts` |

