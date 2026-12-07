<!-- Generated file — do not edit; regenerated with the SDK. -->

# ChannelApi — operations

Accessor: `client.channelApi` · Source: `src/resources/channel-api.ts` · 5 operations · Request and error types: namespace `ChannelApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudtrail`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createChannel

- **Signature**: `createChannel(request: ChannelApi.CreateChannelRequestParams, options?: RequestOptions): ApiPromise<undefined, ChannelApi.CreateChannelError>`
- **Wire**: `POST /#CreateChannel`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `ChannelApi.CreateChannelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ChannelApi.CreateChannelRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTarget` | `xAmzTargetSchema` | `src/models/xamz-target.ts` |

### deleteChannel

- **Signature**: `deleteChannel(request: ChannelApi.DeleteChannelRequestParams, options?: RequestOptions): ApiPromise<undefined, ChannelApi.DeleteChannelError>`
- **Wire**: `POST /#DeleteChannel`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `ChannelApi.DeleteChannelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ChannelApi.DeleteChannelRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteChannel` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteChannel` | `xAmzTargetDeleteChannelSchema` | `src/models/xamz-target-delete-channel.ts` |

### getChannel

- **Signature**: `getChannel(request: ChannelApi.GetChannelRequestParams, options?: RequestOptions): ApiPromise<undefined, ChannelApi.GetChannelError>`
- **Wire**: `POST /#GetChannel`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `ChannelApi.GetChannelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ChannelApi.GetChannelRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetChannel` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetChannel` | `xAmzTargetGetChannelSchema` | `src/models/xamz-target-get-channel.ts` |

### listChannels

- **Signature**: `listChannels(request: ChannelApi.ListChannelsRequestParams, options?: RequestOptions): ApiPromise<undefined, ChannelApi.ListChannelsError>`
- **Wire**: `POST /#ListChannels`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `ChannelApi.ListChannelsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ChannelApi.ListChannelsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListChannels` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListChannels` | `xAmzTargetListChannelsSchema` | `src/models/xamz-target-list-channels.ts` |

### updateChannel

- **Signature**: `updateChannel(request: ChannelApi.UpdateChannelRequestParams, options?: RequestOptions): ApiPromise<undefined, ChannelApi.UpdateChannelError>`
- **Wire**: `POST /#UpdateChannel`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudtrailError` with `kind: "api"`, an instance of `ChannelApi.UpdateChannelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ChannelApi.UpdateChannelRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateChannel` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateChannel` | `xAmzTargetUpdateChannelSchema` | `src/models/xamz-target-update-channel.ts` |

