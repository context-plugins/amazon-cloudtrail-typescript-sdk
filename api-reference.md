# Reference

> Source: [AmazonCloudtrailClient](src/client.ts)

## ChannelApi

> Source: [ChannelApi](src/resources/channel-api.ts)

<details>
<summary><code>createChannel(request: ChannelApi.CreateChannelRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ChannelApi.CreateChannelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. Creates a channel for CloudTrail to ingest events from a partner or external source. After you create a channel, a CloudTrail Lake event data store can log events from the partner or source that you specify.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.channelApi.createChannel({ xAmzTarget: XAmzTarget.CloudTrail20131101CreateChannel });
} catch (err) {
  // TODO: Handle 'err' of type ChannelApi.CreateChannelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.channelApi
  .createChannel({ xAmzTarget: XAmzTarget.CloudTrail20131101CreateChannel })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTarget](src/models/xamz-target.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.channelApi.createChannel(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ChannelApi.CreateChannelError](src/resources/channel-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.channelApi.createChannel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ChannelApi.CreateChannelError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteChannel(request: ChannelApi.DeleteChannelRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ChannelApi.DeleteChannelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. Deletes a channel.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.channelApi.deleteChannel({
    xAmzTarget: XAmzTargetDeleteChannel.CloudTrail20131101DeleteChannel,
  });
} catch (err) {
  // TODO: Handle 'err' of type ChannelApi.DeleteChannelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.channelApi
  .deleteChannel({ xAmzTarget: XAmzTargetDeleteChannel.CloudTrail20131101DeleteChannel })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteChannel](src/models/xamz-target-delete-channel.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.channelApi.deleteChannel(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ChannelApi.DeleteChannelError](src/resources/channel-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.channelApi.deleteChannel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ChannelApi.DeleteChannelError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getChannel(request: ChannelApi.GetChannelRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ChannelApi.GetChannelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. Returns information about a specific channel.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.channelApi.getChannel({ xAmzTarget: XAmzTargetGetChannel.CloudTrail20131101GetChannel });
} catch (err) {
  // TODO: Handle 'err' of type ChannelApi.GetChannelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.channelApi
  .getChannel({ xAmzTarget: XAmzTargetGetChannel.CloudTrail20131101GetChannel })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetChannel](src/models/xamz-target-get-channel.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.channelApi.getChannel(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ChannelApi.GetChannelError](src/resources/channel-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.channelApi.getChannel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ChannelApi.GetChannelError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listChannels(request: ChannelApi.ListChannelsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ChannelApi.ListChannelsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. Lists the channels in the current account, and their source names.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.channelApi.listChannels({ xAmzTarget: XAmzTargetListChannels.CloudTrail20131101ListChannels });
} catch (err) {
  // TODO: Handle 'err' of type ChannelApi.ListChannelsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.channelApi
  .listChannels({ xAmzTarget: XAmzTargetListChannels.CloudTrail20131101ListChannels })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListChannels](src/models/xamz-target-list-channels.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.channelApi.listChannels(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ChannelApi.ListChannelsError](src/resources/channel-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.channelApi.listChannels(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ChannelApi.ListChannelsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateChannel(request: ChannelApi.UpdateChannelRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ChannelApi.UpdateChannelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. Updates a channel specified by a required channel ARN or UUID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.channelApi.updateChannel({
    xAmzTarget: XAmzTargetUpdateChannel.CloudTrail20131101UpdateChannel,
  });
} catch (err) {
  // TODO: Handle 'err' of type ChannelApi.UpdateChannelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.channelApi
  .updateChannel({ xAmzTarget: XAmzTargetUpdateChannel.CloudTrail20131101UpdateChannel })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateChannel](src/models/xamz-target-update-channel.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.channelApi.updateChannel(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ChannelApi.UpdateChannelError](src/resources/channel-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.channelApi.updateChannel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ChannelApi.UpdateChannelError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Dashboard

> Source: [Dashboard](src/resources/dashboard.ts)

<details>
<summary><code>createDashboard(request: Dashboard.CreateDashboardRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Dashboard.CreateDashboardError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. Creates a custom dashboard or the Highlights dashboard. Custom dashboards - Custom dashboards allow you to query events in any event data store type. You can add up to 10 widgets to a custom dashboard. You can manually refresh a custom dashboard, or you can set a refresh schedule. Highlights dashboard - You can create the Highlights dashboard to see a summary of key user activities and API usage across all your event data stores. CloudTrail Lake manages the Highlights dashboard and refreshes the dashboard every 6 hours. To create the Highlights dashboard, you must set and enable a refresh schedule. CloudTrail runs queries to populate the dashboard's widgets during a manual or scheduled refresh. CloudTrail must be granted permissions to run the StartQuery operation on your behalf. To provide permissions, run the PutResourcePolicy operation to attach a resource-based policy to each event data store. For more inform

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dashboard.createDashboard({
    xAmzTarget: XAmzTargetAwsCloudTrailDashboardApi.CloudTrail20131101CreateDashboard,
  });
} catch (err) {
  // TODO: Handle 'err' of type Dashboard.CreateDashboardError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dashboard
  .createDashboard({ xAmzTarget: XAmzTargetAwsCloudTrailDashboardApi.CloudTrail20131101CreateDashboard })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsCloudTrailDashboardApi](src/models/xamz-target-aws-cloud-trail-dashboard-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dashboard.createDashboard(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Dashboard.CreateDashboardError](src/resources/dashboard.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dashboard.createDashboard(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Dashboard.CreateDashboardError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDashboard(request: Dashboard.DeleteDashboardRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Dashboard.DeleteDashboardError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. Deletes the specified dashboard. You cannot delete a dashboard that has termination protection enabled.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dashboard.deleteDashboard({
    xAmzTarget: XAmzTargetDeleteDashboard.CloudTrail20131101DeleteDashboard,
  });
} catch (err) {
  // TODO: Handle 'err' of type Dashboard.DeleteDashboardError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dashboard
  .deleteDashboard({ xAmzTarget: XAmzTargetDeleteDashboard.CloudTrail20131101DeleteDashboard })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteDashboard](src/models/xamz-target-delete-dashboard.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dashboard.deleteDashboard(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Dashboard.DeleteDashboardError](src/resources/dashboard.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dashboard.deleteDashboard(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Dashboard.DeleteDashboardError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDashboard(request: Dashboard.GetDashboardRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Dashboard.GetDashboardError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. Returns the specified dashboard.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dashboard.getDashboard({ xAmzTarget: XAmzTargetGetDashboard.CloudTrail20131101GetDashboard });
} catch (err) {
  // TODO: Handle 'err' of type Dashboard.GetDashboardError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dashboard
  .getDashboard({ xAmzTarget: XAmzTargetGetDashboard.CloudTrail20131101GetDashboard })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetDashboard](src/models/xamz-target-get-dashboard.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dashboard.getDashboard(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Dashboard.GetDashboardError](src/resources/dashboard.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dashboard.getDashboard(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Dashboard.GetDashboardError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDashboards(request: Dashboard.ListDashboardsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Dashboard.ListDashboardsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. Returns information about all dashboards in the account, in the current Region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dashboard.listDashboards({
    xAmzTarget: XAmzTargetListDashboards.CloudTrail20131101ListDashboards,
  });
} catch (err) {
  // TODO: Handle 'err' of type Dashboard.ListDashboardsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dashboard
  .listDashboards({ xAmzTarget: XAmzTargetListDashboards.CloudTrail20131101ListDashboards })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListDashboards](src/models/xamz-target-list-dashboards.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dashboard.listDashboards(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Dashboard.ListDashboardsError](src/resources/dashboard.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dashboard.listDashboards(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Dashboard.ListDashboardsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDashboard(request: Dashboard.UpdateDashboardRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Dashboard.UpdateDashboardError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. Updates the specified dashboard. To set a refresh schedule, CloudTrail must be granted permissions to run the StartDashboardRefresh operation to refresh the dashboard on your behalf. To provide permissions, run the PutResourcePolicy operation to attach a resource-based policy to the dashboard. For more information, see Resource-based policy example for a dashboard in the CloudTrail User Guide. CloudTrail runs queries to populate the dashboard's widgets during a manual or scheduled refresh. CloudTrail must be granted permissions to run the StartQuery operation on your behalf. To provide permissions, run the PutResourcePolicy operation to attach a resource-based policy to each event data store. For more information, see Example: Allow CloudTrail to run queries to populate a dashboard in the CloudTrail User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dashboard.updateDashboard({
    xAmzTarget: XAmzTargetUpdateDashboard.CloudTrail20131101UpdateDashboard,
  });
} catch (err) {
  // TODO: Handle 'err' of type Dashboard.UpdateDashboardError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dashboard
  .updateDashboard({ xAmzTarget: XAmzTargetUpdateDashboard.CloudTrail20131101UpdateDashboard })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateDashboard](src/models/xamz-target-update-dashboard.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dashboard.updateDashboard(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Dashboard.UpdateDashboardError](src/resources/dashboard.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dashboard.updateDashboard(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Dashboard.UpdateDashboardError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## EventDataStores

> Source: [EventDataStores](src/resources/event-data-stores.ts)

<details>
<summary><code>createEventDataStore(request: EventDataStores.CreateEventDataStoreRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, EventDataStores.CreateEventDataStoreError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. Creates a new event data store.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.eventDataStores.createEventDataStore({
    xAmzTarget: XAmzTargetAwsCloudTrailEventDataStoresApi.CloudTrail20131101CreateEventDataStore,
  });
} catch (err) {
  // TODO: Handle 'err' of type EventDataStores.CreateEventDataStoreError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.eventDataStores
  .createEventDataStore({
    xAmzTarget: XAmzTargetAwsCloudTrailEventDataStoresApi.CloudTrail20131101CreateEventDataStore,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsCloudTrailEventDataStoresApi](src/models/xamz-target-aws-cloud-trail-event-data-stores-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.eventDataStores.createEventDataStore(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[EventDataStores.CreateEventDataStoreError](src/resources/event-data-stores.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.eventDataStores.createEventDataStore(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, EventDataStores.CreateEventDataStoreError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteEventDataStore(request: EventDataStores.DeleteEventDataStoreRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, EventDataStores.DeleteEventDataStoreError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. Disables the event data store specified by EventDataStore, which accepts an event data store ARN. After you run DeleteEventDataStore, the event data store enters a PENDING_DELETION state, and is automatically deleted after a wait period of seven days. TerminationProtectionEnabled must be set to False on the event data store and the FederationStatus must be DISABLED. You cannot delete an event data store if TerminationProtectionEnabled is True or the FederationStatus is ENABLED. After you run DeleteEventDataStore on an event data store, you cannot run ListQueries, DescribeQuery, or GetQueryResults on queries that are using an event data store in a PENDING_DELETION state. An event data store in the PENDING_DELETION state does not incur costs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.eventDataStores.deleteEventDataStore({
    xAmzTarget: XAmzTargetDeleteEventDataStore.CloudTrail20131101DeleteEventDataStore,
  });
} catch (err) {
  // TODO: Handle 'err' of type EventDataStores.DeleteEventDataStoreError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.eventDataStores
  .deleteEventDataStore({ xAmzTarget: XAmzTargetDeleteEventDataStore.CloudTrail20131101DeleteEventDataStore })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteEventDataStore](src/models/xamz-target-delete-event-data-store.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.eventDataStores.deleteEventDataStore(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[EventDataStores.DeleteEventDataStoreError](src/resources/event-data-stores.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.eventDataStores.deleteEventDataStore(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, EventDataStores.DeleteEventDataStoreError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getEventDataStore(request: EventDataStores.GetEventDataStoreRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, EventDataStores.GetEventDataStoreError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. Returns information about an event data store specified as either an ARN or the ID portion of the ARN.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.eventDataStores.getEventDataStore({
    xAmzTarget: XAmzTargetGetEventDataStore.CloudTrail20131101GetEventDataStore,
  });
} catch (err) {
  // TODO: Handle 'err' of type EventDataStores.GetEventDataStoreError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.eventDataStores
  .getEventDataStore({ xAmzTarget: XAmzTargetGetEventDataStore.CloudTrail20131101GetEventDataStore })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetEventDataStore](src/models/xamz-target-get-event-data-store.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.eventDataStores.getEventDataStore(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[EventDataStores.GetEventDataStoreError](src/resources/event-data-stores.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.eventDataStores.getEventDataStore(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, EventDataStores.GetEventDataStoreError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listEventDataStores(request: EventDataStores.ListEventDataStoresRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, EventDataStores.ListEventDataStoresError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. Returns information about all event data stores in the account, in the current Region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.eventDataStores.listEventDataStores({
    xAmzTarget: XAmzTargetListEventDataStores.CloudTrail20131101ListEventDataStores,
  });
} catch (err) {
  // TODO: Handle 'err' of type EventDataStores.ListEventDataStoresError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.eventDataStores
  .listEventDataStores({ xAmzTarget: XAmzTargetListEventDataStores.CloudTrail20131101ListEventDataStores })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListEventDataStores](src/models/xamz-target-list-event-data-stores.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.eventDataStores.listEventDataStores(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[EventDataStores.ListEventDataStoresError](src/resources/event-data-stores.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.eventDataStores.listEventDataStores(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, EventDataStores.ListEventDataStoresError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>restoreEventDataStore(request: EventDataStores.RestoreEventDataStoreRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, EventDataStores.RestoreEventDataStoreError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. Restores a deleted event data store specified by EventDataStore, which accepts an event data store ARN. You can only restore a deleted event data store within the seven-day wait period after deletion. Restoring an event data store can take several minutes, depending on the size of the event data store.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.eventDataStores.restoreEventDataStore({
    xAmzTarget: XAmzTargetRestoreEventDataStore.CloudTrail20131101RestoreEventDataStore,
  });
} catch (err) {
  // TODO: Handle 'err' of type EventDataStores.RestoreEventDataStoreError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.eventDataStores
  .restoreEventDataStore({
    xAmzTarget: XAmzTargetRestoreEventDataStore.CloudTrail20131101RestoreEventDataStore,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRestoreEventDataStore](src/models/xamz-target-restore-event-data-store.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.eventDataStores.restoreEventDataStore(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[EventDataStores.RestoreEventDataStoreError](src/resources/event-data-stores.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.eventDataStores.restoreEventDataStore(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, EventDataStores.RestoreEventDataStoreError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateEventDataStore(request: EventDataStores.UpdateEventDataStoreRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, EventDataStores.UpdateEventDataStoreError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. Updates an event data store. The required EventDataStore value is an ARN or the ID portion of the ARN. Other parameters are optional, but at least one optional parameter must be specified, or CloudTrail throws an error. RetentionPeriod is in days, and valid values are integers between 7 and 3653 if the BillingMode is set to EXTENDABLE_RETENTION_PRICING, or between 7 and 2557 if BillingMode is set to FIXED_RETENTION_PRICING. By default, TerminationProtection is enabled. For event data stores for CloudTrail events, AdvancedEventSelectors includes or excludes management, data, or network activity events in your event data store. For more information about AdvancedEventSelectors, see AdvancedEventSelectors. For event data stores for CloudTrail Insights events, Config configuration items, Audit Manager evidence, or non-Amazon Web Services events, AdvancedEventSelectors includes events of that type in your event data s

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.eventDataStores.updateEventDataStore({
    xAmzTarget: XAmzTargetUpdateEventDataStore.CloudTrail20131101UpdateEventDataStore,
  });
} catch (err) {
  // TODO: Handle 'err' of type EventDataStores.UpdateEventDataStoreError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.eventDataStores
  .updateEventDataStore({ xAmzTarget: XAmzTargetUpdateEventDataStore.CloudTrail20131101UpdateEventDataStore })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateEventDataStore](src/models/xamz-target-update-event-data-store.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.eventDataStores.updateEventDataStore(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[EventDataStores.UpdateEventDataStoreError](src/resources/event-data-stores.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.eventDataStores.updateEventDataStore(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, EventDataStores.UpdateEventDataStoreError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Events

> Source: [Events](src/resources/events.ts)

<details>
<summary><code>lookupEvents(request: Events.LookupEventsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Events.LookupEventsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Looks up management events or CloudTrail Insights events that are captured by CloudTrail. You can look up events that occurred in a Region within the last 90 days. LookupEvents returns recent Insights events for trails that enable Insights. To view Insights events for an event data store, you can run queries on your Insights event data store, and you can also view the Lake dashboard for Insights. Lookup supports the following attributes for management events: Amazon Web Services access key Event ID Event name Event source Read only Resource name Resource type User name Lookup supports the following attributes for Insights events: Event ID Event name Event source All attributes are optional. The default number of results returned is 50, with a maximum of 50 possible. The response includes a token that you can use to get the next page of results. The rate of lookup requests is limited to two per second, per account, per Region. If this limit is exceeded, a throttling error occurs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.events.lookupEvents({
    xAmzTarget: XAmzTargetAwsCloudTrailEventsApi.CloudTrail20131101LookupEvents,
  });
} catch (err) {
  // TODO: Handle 'err' of type Events.LookupEventsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.events
  .lookupEvents({ xAmzTarget: XAmzTargetAwsCloudTrailEventsApi.CloudTrail20131101LookupEvents })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsCloudTrailEventsApi](src/models/xamz-target-aws-cloud-trail-events-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.events.lookupEvents(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Events.LookupEventsError](src/resources/events.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.events.lookupEvents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Events.LookupEventsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Import

> Source: [Import](src/resources/import.ts)

<details>
<summary><code>getImport(request: Import.GetImportRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Import.GetImportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. Returns information about a specific import.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.import.getImport({ xAmzTarget: XAmzTargetAwsCloudTrailImportApi.CloudTrail20131101GetImport });
} catch (err) {
  // TODO: Handle 'err' of type Import.GetImportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.import
  .getImport({ xAmzTarget: XAmzTargetAwsCloudTrailImportApi.CloudTrail20131101GetImport })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsCloudTrailImportApi](src/models/xamz-target-aws-cloud-trail-import-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.import.getImport(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Import.GetImportError](src/resources/import.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.import.getImport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Import.GetImportError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listImports(request: Import.ListImportsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Import.ListImportsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. Returns information on all imports, or a select set of imports by ImportStatus or Destination.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.import.listImports({ xAmzTarget: XAmzTargetListImports.CloudTrail20131101ListImports });
} catch (err) {
  // TODO: Handle 'err' of type Import.ListImportsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.import
  .listImports({ xAmzTarget: XAmzTargetListImports.CloudTrail20131101ListImports })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListImports](src/models/xamz-target-list-imports.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.import.listImports(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Import.ListImportsError](src/resources/import.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.import.listImports(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Import.ListImportsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startImport(request: Import.StartImportRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Import.StartImportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. Starts an import of logged trail events from a source S3 bucket to a destination event data store. By default, CloudTrail only imports events contained in the S3 bucket's CloudTrail prefix and the prefixes inside the CloudTrail prefix, and does not check prefixes for other Amazon Web Services services. If you want to import CloudTrail events contained in another prefix, you must include the prefix in the S3LocationUri. For more considerations about importing trail events, see Considerations for copying trail events in the CloudTrail User Guide. When you start a new import, the Destinations and ImportSource parameters are required. Before starting a new import, disable any access control lists (ACLs) attached to the source S3 bucket. For more information about disabling ACLs, see Controlling ownership of objects and disabling ACLs for your bucket. When you retry an import, the ImportID parameter is required. If th

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.import.startImport({ xAmzTarget: XAmzTargetStartImport.CloudTrail20131101StartImport });
} catch (err) {
  // TODO: Handle 'err' of type Import.StartImportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.import
  .startImport({ xAmzTarget: XAmzTargetStartImport.CloudTrail20131101StartImport })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartImport](src/models/xamz-target-start-import.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.import.startImport(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Import.StartImportError](src/resources/import.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.import.startImport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Import.StartImportError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopImport(request: Import.StopImportRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Import.StopImportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. Stops a specified import.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.import.stopImport({ xAmzTarget: XAmzTargetStopImport.CloudTrail20131101StopImport });
} catch (err) {
  // TODO: Handle 'err' of type Import.StopImportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.import
  .stopImport({ xAmzTarget: XAmzTargetStopImport.CloudTrail20131101StopImport })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStopImport](src/models/xamz-target-stop-import.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.import.stopImport(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Import.StopImportError](src/resources/import.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.import.stopImport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Import.StopImportError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>deregisterOrganizationDelegatedAdmin(request: Operations.DeregisterOrganizationDelegatedAdminRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DeregisterOrganizationDelegatedAdminError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes CloudTrail delegated administrator permissions from a member account in an organization.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.deregisterOrganizationDelegatedAdmin({
    xAmzTarget:
      XAmzTargetDeregisterOrganizationDelegatedAdmin.CloudTrail20131101DeregisterOrganizationDelegatedAdmin,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeregisterOrganizationDelegatedAdminError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .deregisterOrganizationDelegatedAdmin({
    xAmzTarget:
      XAmzTargetDeregisterOrganizationDelegatedAdmin.CloudTrail20131101DeregisterOrganizationDelegatedAdmin,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeregisterOrganizationDelegatedAdmin](src/models/xamz-target-deregister-organization-delegated-admin.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deregisterOrganizationDelegatedAdmin(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DeregisterOrganizationDelegatedAdminError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deregisterOrganizationDelegatedAdmin(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DeregisterOrganizationDelegatedAdminError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disableFederation(request: Operations.DisableFederationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DisableFederationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. Disables Lake query federation on the specified event data store. When you disable federation, CloudTrail disables the integration with Glue, Lake Formation, and Amazon Athena. After disabling Lake query federation, you can no longer query your event data in Amazon Athena. No CloudTrail Lake data is deleted when you disable federation and you can continue to run queries in CloudTrail Lake.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.disableFederation({
    xAmzTarget: XAmzTargetDisableFederation.CloudTrail20131101DisableFederation,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DisableFederationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .disableFederation({ xAmzTarget: XAmzTargetDisableFederation.CloudTrail20131101DisableFederation })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDisableFederation](src/models/xamz-target-disable-federation.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.disableFederation(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DisableFederationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.disableFederation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DisableFederationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>enableFederation(request: Operations.EnableFederationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.EnableFederationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. Enables Lake query federation on the specified event data store. Federating an event data store lets you view the metadata associated with the event data store in the Glue Data Catalog and run SQL queries against your event data using Amazon Athena. The table metadata stored in the Glue Data Catalog lets the Athena query engine know how to find, read, and process the data that you want to query. When you enable Lake query federation, CloudTrail creates a managed database named aws:cloudtrail (if the database doesn't already exist) and a managed federated table in the Glue Data Catalog. The event data store ID is used for the table name. CloudTrail registers the role ARN and event data store in Lake Formation, the service responsible for allowing fine-grained access control of the federated resources in the Glue Data Catalog. For more information about Lake query federation, see Federate an event data store.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.enableFederation({
    xAmzTarget: XAmzTargetEnableFederation.CloudTrail20131101EnableFederation,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.EnableFederationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .enableFederation({ xAmzTarget: XAmzTargetEnableFederation.CloudTrail20131101EnableFederation })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetEnableFederation](src/models/xamz-target-enable-federation.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.enableFederation(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.EnableFederationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.enableFederation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.EnableFederationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getEventConfiguration(request: Operations.GetEventConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetEventConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the current event configuration settings for the specified event data store or trail. The response includes maximum event size configuration, the context key selectors configured for the event data store, and any aggregation settings configured for the trail.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getEventConfiguration({
    xAmzTarget: XAmzTargetGetEventConfiguration.CloudTrail20131101GetEventConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetEventConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getEventConfiguration({
    xAmzTarget: XAmzTargetGetEventConfiguration.CloudTrail20131101GetEventConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetEventConfiguration](src/models/xamz-target-get-event-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getEventConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetEventConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getEventConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetEventConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getEventSelectors(request: Operations.GetEventSelectorsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetEventSelectorsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the settings for the event selectors that you configured for your trail. The information returned for your event selectors includes the following: If your event selector includes read-only events, write-only events, or all events. This applies to management events, data events, and network activity events. If your event selector includes management events. If your event selector includes network activity events, the event sources for which you are logging network activity events. If your event selector includes data events, the resources on which you are logging data events. For more information about logging management, data, and network activity events, see the following topics in the CloudTrail User Guide: Logging management events Logging data events Logging network activity events

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getEventSelectors({
    xAmzTarget: XAmzTargetGetEventSelectors.CloudTrail20131101GetEventSelectors,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetEventSelectorsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getEventSelectors({ xAmzTarget: XAmzTargetGetEventSelectors.CloudTrail20131101GetEventSelectors })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetEventSelectors](src/models/xamz-target-get-event-selectors.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getEventSelectors(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetEventSelectorsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getEventSelectors(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetEventSelectorsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getInsightSelectors(request: Operations.GetInsightSelectorsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetInsightSelectorsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the settings for the Insights event selectors that you configured for your trail or event data store. GetInsightSelectors shows if CloudTrail Insights logging is enabled and which Insights types are configured with corresponding event categories. If you run GetInsightSelectors on a trail or event data store that does not have Insights events enabled, the operation throws the exception InsightNotEnabledException Specify either the EventDataStore parameter to get Insights event selectors for an event data store, or the TrailName parameter to the get Insights event selectors for a trail. You cannot specify these parameters together. For more information, see Working with CloudTrail Insights in the CloudTrail User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getInsightSelectors({
    xAmzTarget: XAmzTargetGetInsightSelectors.CloudTrail20131101GetInsightSelectors,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetInsightSelectorsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getInsightSelectors({ xAmzTarget: XAmzTargetGetInsightSelectors.CloudTrail20131101GetInsightSelectors })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetInsightSelectors](src/models/xamz-target-get-insight-selectors.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getInsightSelectors(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetInsightSelectorsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getInsightSelectors(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetInsightSelectorsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getQueryResults(request: Operations.GetQueryResultsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetQueryResultsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. Gets event data results of a query. You must specify the QueryID value returned by the StartQuery operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getQueryResults({
    xAmzTarget: XAmzTargetGetQueryResults.CloudTrail20131101GetQueryResults,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetQueryResultsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getQueryResults({ xAmzTarget: XAmzTargetGetQueryResults.CloudTrail20131101GetQueryResults })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetQueryResults](src/models/xamz-target-get-query-results.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getQueryResults(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetQueryResultsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getQueryResults(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetQueryResultsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTrailStatus(request: Operations.GetTrailStatusRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetTrailStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a JSON-formatted list of information about the specified trail. Fields include information on delivery errors, Amazon SNS and Amazon S3 errors, and start and stop logging times for each trail. This operation returns trail status from a single Region. To return trail status from all Regions, you must call the operation on each Region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getTrailStatus({
    xAmzTarget: XAmzTargetGetTrailStatus.CloudTrail20131101GetTrailStatus,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetTrailStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getTrailStatus({ xAmzTarget: XAmzTargetGetTrailStatus.CloudTrail20131101GetTrailStatus })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetTrailStatus](src/models/xamz-target-get-trail-status.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getTrailStatus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetTrailStatusError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getTrailStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetTrailStatusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listImportFailures(request: Operations.ListImportFailuresRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListImportFailuresError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. Returns a list of failures for the specified import.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listImportFailures({
    xAmzTarget: XAmzTargetListImportFailures.CloudTrail20131101ListImportFailures,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListImportFailuresError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listImportFailures({ xAmzTarget: XAmzTargetListImportFailures.CloudTrail20131101ListImportFailures })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListImportFailures](src/models/xamz-target-list-import-failures.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listImportFailures(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListImportFailuresError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listImportFailures(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListImportFailuresError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listInsightsData(request: Operations.ListInsightsDataRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListInsightsDataError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns Insights events generated on a trail that logs data events. You can list Insights events that occurred in a Region within the last 90 days. ListInsightsData supports the following Dimensions for Insights events: Event ID Event name Event source All dimensions are optional. The default number of results returned is 50, with a maximum of 50 possible. The response includes a token that you can use to get the next page of results. The rate of ListInsightsData requests is limited to two per second, per account, per Region. If this limit is exceeded, a throttling error occurs. For data event Insights on organization trails, only the management account and delegated administrator accounts can call ListInsightsData. For these callers, the API returns Insights events only for the caller's own account. Member accounts cannot call this API on organization trails.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listInsightsData({
    xAmzTarget: XAmzTargetListInsightsData.CloudTrail20131101ListInsightsData,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListInsightsDataError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listInsightsData({ xAmzTarget: XAmzTargetListInsightsData.CloudTrail20131101ListInsightsData })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListInsightsData](src/models/xamz-target-list-insights-data.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listInsightsData(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListInsightsDataError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listInsightsData(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListInsightsDataError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listInsightsMetricData(request: Operations.ListInsightsMetricDataRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListInsightsMetricDataError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns Insights metrics data for trails that have enabled Insights. The request must include the EventSource, EventName, and InsightType parameters. If the InsightType is set to ApiErrorRateInsight, the request must also include the ErrorCode parameter. The following are the available time periods for ListInsightsMetricData. Each cutoff is inclusive. Data points with a period of 60 seconds (1-minute) are available for 15 days. Data points with a period of 300 seconds (5-minute) are available for 63 days. Data points with a period of 3600 seconds (1 hour) are available for 90 days. To use ListInsightsMetricData operation, you must have the following permissions: If ListInsightsMetricData is invoked with TrailName parameter, access to the ListInsightsMetricData API operation is linked to the cloudtrail:LookupEvents action and cloudtrail:ListInsightsData. To use this operation, you must have permissions to perform the cloudtrail:LookupEvents and cloudtrail:ListInsightsData action on the specific trail. If ListInsightsMetricData is invoked without TrailName parameter, access to the ListInsightsMetricData API operation is linked to the cloudtrail:LookupEvents action only. To use this o

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listInsightsMetricData({
    xAmzTarget: XAmzTargetListInsightsMetricData.CloudTrail20131101ListInsightsMetricData,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListInsightsMetricDataError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listInsightsMetricData({
    xAmzTarget: XAmzTargetListInsightsMetricData.CloudTrail20131101ListInsightsMetricData,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListInsightsMetricData](src/models/xamz-target-list-insights-metric-data.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listInsightsMetricData(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListInsightsMetricDataError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listInsightsMetricData(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListInsightsMetricDataError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPublicKeys(request: Operations.ListPublicKeysRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListPublicKeysError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns all public keys whose private keys were used to sign the digest files within the specified time range. The public key is needed to validate digest files that were signed with its corresponding private key. CloudTrail uses different private and public key pairs per Region. Each digest file is signed with a private key unique to its Region. When you validate a digest file from a specific Region, you must look in the same Region for its corresponding public key.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listPublicKeys({
    xAmzTarget: XAmzTargetListPublicKeys.CloudTrail20131101ListPublicKeys,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListPublicKeysError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listPublicKeys({ xAmzTarget: XAmzTargetListPublicKeys.CloudTrail20131101ListPublicKeys })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListPublicKeys](src/models/xamz-target-list-public-keys.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listPublicKeys(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListPublicKeysError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listPublicKeys(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListPublicKeysError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>lookupEvents2(request: Operations.LookupEvents2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.LookupEvents2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Looks up management events or CloudTrail Insights events that are captured by CloudTrail. You can look up events that occurred in a Region within the last 90 days. LookupEvents returns recent Insights events for trails that enable Insights. To view Insights events for an event data store, you can run queries on your Insights event data store, and you can also view the Lake dashboard for Insights. Lookup supports the following attributes for management events: Amazon Web Services access key Event ID Event name Event source Read only Resource name Resource type User name Lookup supports the following attributes for Insights events: Event ID Event name Event source All attributes are optional. The default number of results returned is 50, with a maximum of 50 possible. The response includes a token that you can use to get the next page of results. The rate of lookup requests is limited to two per second, per account, per Region. If this limit is exceeded, a throttling error occurs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.lookupEvents2({
    xAmzTarget: XAmzTargetAwsCloudTrailEventsApi.CloudTrail20131101LookupEvents,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.LookupEvents2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .lookupEvents2({ xAmzTarget: XAmzTargetAwsCloudTrailEventsApi.CloudTrail20131101LookupEvents })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsCloudTrailEventsApi](src/models/xamz-target-aws-cloud-trail-events-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.lookupEvents2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.LookupEvents2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.lookupEvents2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.LookupEvents2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putAuditEvents(request: Operations.PutAuditEventsRequestParams, options?: RequestOptions): ApiPromise&lt;PutAuditEventsResponse, Operations.PutAuditEventsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Ingests your application events into CloudTrail Lake. A required parameter, auditEvents, accepts the JSON records (also called payload) of events that you want CloudTrail to ingest. You can add up to 100 of these events (or up to 1 MB) per PutAuditEvents request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.putAuditEvents({ channelArn: "some example string" });
  // TODO: Handle 'response' of type PutAuditEventsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutAuditEventsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.putAuditEvents({ channelArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PutAuditEventsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>channelArn</code> | <code>string</code> | The ARN or ID (the ARN suffix) of a channel. |
| <code>externalId?</code> | <code>string</code> | A unique identifier that is conditionally required when the channel's resource policy includes an external ID. This value can be any string, such as a passphrase or account number. |
| <code>body?</code> | <code>[PutAuditEventsRequest](src/models/put-audit-events-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putAuditEvents(request)`

- **OnSuccess**: <code>[PutAuditEventsResponse](src/models/put-audit-events-response.ts)</code>
- **OnError**: throws <code>[Operations.PutAuditEventsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putAuditEvents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PutAuditEventsResponse, Operations.PutAuditEventsError&gt;</code>, with `result.value` of type <code>[PutAuditEventsResponse](src/models/put-audit-events-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putEventConfiguration(request: Operations.PutEventConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.PutEventConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the event configuration settings for the specified event data store or trail. This operation supports updating the maximum event size, adding or modifying context key selectors for event data store, and configuring aggregation settings for the trail.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.putEventConfiguration({
    xAmzTarget: XAmzTargetPutEventConfiguration.CloudTrail20131101PutEventConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutEventConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .putEventConfiguration({
    xAmzTarget: XAmzTargetPutEventConfiguration.CloudTrail20131101PutEventConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutEventConfiguration](src/models/xamz-target-put-event-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putEventConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.PutEventConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putEventConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.PutEventConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putEventSelectors(request: Operations.PutEventSelectorsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.PutEventSelectorsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Configures event selectors (also referred to as basic event selectors) or advanced event selectors for your trail. You can use either AdvancedEventSelectors or EventSelectors, but not both. If you apply AdvancedEventSelectors to a trail, any existing EventSelectors are overwritten. You can use AdvancedEventSelectors to log management events, data events for all resource types, and network activity events. You can use EventSelectors to log management events and data events for the following resource types: AWS::DynamoDB::Table AWS::Lambda::Function AWS::S3::Object You can't use EventSelectors to log network activity events. If you want your trail to log Insights events, be sure the event selector or advanced event selector enables logging of the Insights event types you want configured for your trail. For more information about logging Insights events, see Working with CloudTrail Insights in the CloudTrail User Guide. By default, trails created without specific event selectors are configured to log all read and write management events, and no data events or network activity events. When an event occurs in your account, CloudTrail evaluates the event selectors or advanced event selec

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.putEventSelectors({
    xAmzTarget: XAmzTargetPutEventSelectors.CloudTrail20131101PutEventSelectors,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutEventSelectorsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .putEventSelectors({ xAmzTarget: XAmzTargetPutEventSelectors.CloudTrail20131101PutEventSelectors })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutEventSelectors](src/models/xamz-target-put-event-selectors.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putEventSelectors(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.PutEventSelectorsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putEventSelectors(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.PutEventSelectorsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putInsightSelectors(request: Operations.PutInsightSelectorsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.PutInsightSelectorsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lets you enable Insights event logging on specific event categories by specifying the Insights selectors that you want to enable on an existing trail or event data store. You also use PutInsightSelectors to turn off Insights event logging, by passing an empty list of Insights types. The valid Insights event types are ApiErrorRateInsight and ApiCallRateInsight, and valid EventCategories are Management and Data. Insights on data events are not supported on event data stores. For event data stores, you can only enable Insights on management events. To enable Insights on an event data store, you must specify the ARNs (or ID suffix of the ARNs) for the source event data store (EventDataStore) and the destination event data store (InsightsDestination). The source event data store logs management events and enables Insights. The destination event data store logs Insights events based upon the management event activity of the source event data store. The source and destination event data stores must belong to the same Amazon Web Services account. To log Insights events for a trail, you must specify the name (TrailName) of the CloudTrail trail for which you want to change or add Insights se

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.putInsightSelectors({
    xAmzTarget: XAmzTargetPutInsightSelectors.CloudTrail20131101PutInsightSelectors,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutInsightSelectorsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .putInsightSelectors({ xAmzTarget: XAmzTargetPutInsightSelectors.CloudTrail20131101PutInsightSelectors })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutInsightSelectors](src/models/xamz-target-put-insight-selectors.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putInsightSelectors(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.PutInsightSelectorsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putInsightSelectors(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.PutInsightSelectorsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>registerOrganizationDelegatedAdmin(request: Operations.RegisterOrganizationDelegatedAdminRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.RegisterOrganizationDelegatedAdminError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Registers an organization’s member account as the CloudTrail delegated administrator.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.registerOrganizationDelegatedAdmin({
    xAmzTarget:
      XAmzTargetRegisterOrganizationDelegatedAdmin.CloudTrail20131101RegisterOrganizationDelegatedAdmin,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.RegisterOrganizationDelegatedAdminError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .registerOrganizationDelegatedAdmin({
    xAmzTarget:
      XAmzTargetRegisterOrganizationDelegatedAdmin.CloudTrail20131101RegisterOrganizationDelegatedAdmin,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRegisterOrganizationDelegatedAdmin](src/models/xamz-target-register-organization-delegated-admin.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.registerOrganizationDelegatedAdmin(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.RegisterOrganizationDelegatedAdminError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.registerOrganizationDelegatedAdmin(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.RegisterOrganizationDelegatedAdminError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>searchSampleQueries(request: Operations.SearchSampleQueriesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.SearchSampleQueriesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. Searches sample queries and returns a list of sample queries that are sorted by relevance. To search for sample queries, provide a natural language SearchPhrase in English.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.searchSampleQueries({
    xAmzTarget: XAmzTargetSearchSampleQueries.CloudTrail20131101SearchSampleQueries,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.SearchSampleQueriesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .searchSampleQueries({ xAmzTarget: XAmzTargetSearchSampleQueries.CloudTrail20131101SearchSampleQueries })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetSearchSampleQueries](src/models/xamz-target-search-sample-queries.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.searchSampleQueries(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.SearchSampleQueriesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.searchSampleQueries(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.SearchSampleQueriesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startDashboardRefresh(request: Operations.StartDashboardRefreshRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.StartDashboardRefreshError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. Starts a refresh of the specified dashboard. Each time a dashboard is refreshed, CloudTrail runs queries to populate the dashboard's widgets. CloudTrail must be granted permissions to run the StartQuery operation on your behalf. To provide permissions, run the PutResourcePolicy operation to attach a resource-based policy to each event data store. For more information, see Example: Allow CloudTrail to run queries to populate a dashboard in the CloudTrail User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.startDashboardRefresh({
    xAmzTarget: XAmzTargetStartDashboardRefresh.CloudTrail20131101StartDashboardRefresh,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.StartDashboardRefreshError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .startDashboardRefresh({
    xAmzTarget: XAmzTargetStartDashboardRefresh.CloudTrail20131101StartDashboardRefresh,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartDashboardRefresh](src/models/xamz-target-start-dashboard-refresh.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.startDashboardRefresh(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.StartDashboardRefreshError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.startDashboardRefresh(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.StartDashboardRefreshError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startEventDataStoreIngestion(request: Operations.StartEventDataStoreIngestionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.StartEventDataStoreIngestionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. Starts the ingestion of live events on an event data store specified as either an ARN or the ID portion of the ARN. To start ingestion, the event data store Status must be STOPPED_INGESTION and the eventCategory must be Management, Data, NetworkActivity, or ConfigurationItem.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.startEventDataStoreIngestion({
    xAmzTarget: XAmzTargetStartEventDataStoreIngestion.CloudTrail20131101StartEventDataStoreIngestion,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.StartEventDataStoreIngestionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .startEventDataStoreIngestion({
    xAmzTarget: XAmzTargetStartEventDataStoreIngestion.CloudTrail20131101StartEventDataStoreIngestion,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartEventDataStoreIngestion](src/models/xamz-target-start-event-data-store-ingestion.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.startEventDataStoreIngestion(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.StartEventDataStoreIngestionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.startEventDataStoreIngestion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.StartEventDataStoreIngestionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startLogging(request: Operations.StartLoggingRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.StartLoggingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts the recording of Amazon Web Services API calls and log file delivery for a trail. For a trail that is enabled in all Regions, this operation must be called from the Region in which the trail was created. This operation cannot be called on the shadow trails (replicated trails in other Regions) of a trail that is enabled in all Regions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.startLogging({ xAmzTarget: XAmzTargetStartLogging.CloudTrail20131101StartLogging });
} catch (err) {
  // TODO: Handle 'err' of type Operations.StartLoggingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .startLogging({ xAmzTarget: XAmzTargetStartLogging.CloudTrail20131101StartLogging })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartLogging](src/models/xamz-target-start-logging.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.startLogging(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.StartLoggingError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.startLogging(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.StartLoggingError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopEventDataStoreIngestion(request: Operations.StopEventDataStoreIngestionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.StopEventDataStoreIngestionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. Stops the ingestion of live events on an event data store specified as either an ARN or the ID portion of the ARN. To stop ingestion, the event data store Status must be ENABLED and the eventCategory must be Management, Data, NetworkActivity, or ConfigurationItem.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.stopEventDataStoreIngestion({
    xAmzTarget: XAmzTargetStopEventDataStoreIngestion.CloudTrail20131101StopEventDataStoreIngestion,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.StopEventDataStoreIngestionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .stopEventDataStoreIngestion({
    xAmzTarget: XAmzTargetStopEventDataStoreIngestion.CloudTrail20131101StopEventDataStoreIngestion,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStopEventDataStoreIngestion](src/models/xamz-target-stop-event-data-store-ingestion.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.stopEventDataStoreIngestion(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.StopEventDataStoreIngestionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.stopEventDataStoreIngestion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.StopEventDataStoreIngestionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopLogging(request: Operations.StopLoggingRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.StopLoggingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Suspends the recording of Amazon Web Services API calls and log file delivery for the specified trail. Under most circumstances, there is no need to use this action. You can update a trail without stopping it first. This action is the only way to stop recording. For a trail enabled in all Regions, this operation must be called from the Region in which the trail was created, or an InvalidHomeRegionException will occur. This operation cannot be called on the shadow trails (replicated trails in other Regions) of a trail enabled in all Regions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.stopLogging({ xAmzTarget: XAmzTargetStopLogging.CloudTrail20131101StopLogging });
} catch (err) {
  // TODO: Handle 'err' of type Operations.StopLoggingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .stopLogging({ xAmzTarget: XAmzTargetStopLogging.CloudTrail20131101StopLogging })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStopLogging](src/models/xamz-target-stop-logging.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.stopLogging(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.StopLoggingError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.stopLogging(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.StopLoggingError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## QueryApi

> Source: [QueryApi](src/resources/query-api.ts)

<details>
<summary><code>cancelQuery(request: QueryApi.CancelQueryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, QueryApi.CancelQueryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. Cancels a query if the query is not in a terminated state, such as CANCELLED, FAILED, TIMED_OUT, or FINISHED. You must specify an ARN value for EventDataStore. The ID of the query that you want to cancel is also required. When you run CancelQuery, the query status might show as CANCELLED even if the operation is not yet finished.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.queryApi.cancelQuery({
    xAmzTarget: XAmzTargetAwsCloudTrailQueryApi.CloudTrail20131101CancelQuery,
  });
} catch (err) {
  // TODO: Handle 'err' of type QueryApi.CancelQueryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.queryApi
  .cancelQuery({ xAmzTarget: XAmzTargetAwsCloudTrailQueryApi.CloudTrail20131101CancelQuery })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsCloudTrailQueryApi](src/models/xamz-target-aws-cloud-trail-query-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.queryApi.cancelQuery(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[QueryApi.CancelQueryError](src/resources/query-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.queryApi.cancelQuery(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, QueryApi.CancelQueryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeQuery(request: QueryApi.DescribeQueryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, QueryApi.DescribeQueryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. Returns metadata about a query, including query run time in milliseconds, number of events scanned and matched, and query status. If the query results were delivered to an S3 bucket, the response also provides the S3 URI and the delivery status. You must specify either QueryId or QueryAlias. Specifying the QueryAlias parameter returns information about the last query run for the alias. You can provide RefreshId along with QueryAlias to view the query results of a dashboard query for the specified RefreshId.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.queryApi.describeQuery({
    xAmzTarget: XAmzTargetDescribeQuery.CloudTrail20131101DescribeQuery,
  });
} catch (err) {
  // TODO: Handle 'err' of type QueryApi.DescribeQueryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.queryApi
  .describeQuery({ xAmzTarget: XAmzTargetDescribeQuery.CloudTrail20131101DescribeQuery })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeQuery](src/models/xamz-target-describe-query.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.queryApi.describeQuery(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[QueryApi.DescribeQueryError](src/resources/query-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.queryApi.describeQuery(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, QueryApi.DescribeQueryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>generateQuery(request: QueryApi.GenerateQueryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, QueryApi.GenerateQueryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. Generates a query from a natural language prompt. This operation uses generative artificial intelligence (generative AI) to produce a ready-to-use SQL query from the prompt. The prompt can be a question or a statement about the event data in your event data store. For example, you can enter prompts like "What are my top errors in the past month?" and “Give me a list of users that used SNS.” The prompt must be in English. For information about limitations, permissions, and supported Regions, see Create CloudTrail Lake queries from natural language prompts in the CloudTrail user guide. Do not include any personally identifying, confidential, or sensitive information in your prompts. This feature uses generative AI large language models (LLMs); we recommend double-checking the LLM response.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.queryApi.generateQuery({
    xAmzTarget: XAmzTargetGenerateQuery.CloudTrail20131101GenerateQuery,
  });
} catch (err) {
  // TODO: Handle 'err' of type QueryApi.GenerateQueryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.queryApi
  .generateQuery({ xAmzTarget: XAmzTargetGenerateQuery.CloudTrail20131101GenerateQuery })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGenerateQuery](src/models/xamz-target-generate-query.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.queryApi.generateQuery(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[QueryApi.GenerateQueryError](src/resources/query-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.queryApi.generateQuery(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, QueryApi.GenerateQueryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listQueries(request: QueryApi.ListQueriesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, QueryApi.ListQueriesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. Returns a list of queries and query statuses for the past seven days. You must specify an ARN value for EventDataStore. Optionally, to shorten the list of results, you can specify a time range, formatted as timestamps, by adding StartTime and EndTime parameters, and a QueryStatus value. Valid values for QueryStatus include QUEUED, RUNNING, FINISHED, FAILED, TIMED_OUT, or CANCELLED.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.queryApi.listQueries({ xAmzTarget: XAmzTargetListQueries.CloudTrail20131101ListQueries });
} catch (err) {
  // TODO: Handle 'err' of type QueryApi.ListQueriesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.queryApi
  .listQueries({ xAmzTarget: XAmzTargetListQueries.CloudTrail20131101ListQueries })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListQueries](src/models/xamz-target-list-queries.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.queryApi.listQueries(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[QueryApi.ListQueriesError](src/resources/query-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.queryApi.listQueries(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, QueryApi.ListQueriesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startQuery(request: QueryApi.StartQueryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, QueryApi.StartQueryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. Starts a CloudTrail Lake query. Use the QueryStatement parameter to provide your SQL query, enclosed in single quotation marks. Use the optional DeliveryS3Uri parameter to deliver the query results to an S3 bucket. StartQuery requires you specify either the QueryStatement parameter, or a QueryAlias and any QueryParameters. In the current release, the QueryAlias and QueryParameters parameters are used only for the queries that populate the CloudTrail Lake dashboards.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.queryApi.startQuery({ xAmzTarget: XAmzTargetStartQuery.CloudTrail20131101StartQuery });
} catch (err) {
  // TODO: Handle 'err' of type QueryApi.StartQueryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.queryApi
  .startQuery({ xAmzTarget: XAmzTargetStartQuery.CloudTrail20131101StartQuery })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartQuery](src/models/xamz-target-start-query.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.queryApi.startQuery(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[QueryApi.StartQueryError](src/resources/query-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.queryApi.startQuery(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, QueryApi.StartQueryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ResourcePolicy

> Source: [ResourcePolicy](src/resources/resource-policy.ts)

<details>
<summary><code>deleteResourcePolicy(request: ResourcePolicy.DeleteResourcePolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ResourcePolicy.DeleteResourcePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the resource-based policy attached to the CloudTrail event data store, dashboard, or channel.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.resourcePolicy.deleteResourcePolicy({
    xAmzTarget: XAmzTargetAwsCloudTrailResourcePolicyApi.CloudTrail20131101DeleteResourcePolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type ResourcePolicy.DeleteResourcePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resourcePolicy
  .deleteResourcePolicy({
    xAmzTarget: XAmzTargetAwsCloudTrailResourcePolicyApi.CloudTrail20131101DeleteResourcePolicy,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsCloudTrailResourcePolicyApi](src/models/xamz-target-aws-cloud-trail-resource-policy-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resourcePolicy.deleteResourcePolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ResourcePolicy.DeleteResourcePolicyError](src/resources/resource-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resourcePolicy.deleteResourcePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ResourcePolicy.DeleteResourcePolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getResourcePolicy(request: ResourcePolicy.GetResourcePolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ResourcePolicy.GetResourcePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the JSON text of the resource-based policy document attached to the CloudTrail event data store, dashboard, or channel.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.resourcePolicy.getResourcePolicy({
    xAmzTarget: XAmzTargetGetResourcePolicy.CloudTrail20131101GetResourcePolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type ResourcePolicy.GetResourcePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resourcePolicy
  .getResourcePolicy({ xAmzTarget: XAmzTargetGetResourcePolicy.CloudTrail20131101GetResourcePolicy })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetResourcePolicy](src/models/xamz-target-get-resource-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resourcePolicy.getResourcePolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ResourcePolicy.GetResourcePolicyError](src/resources/resource-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resourcePolicy.getResourcePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ResourcePolicy.GetResourcePolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putResourcePolicy(request: ResourcePolicy.PutResourcePolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ResourcePolicy.PutResourcePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Attaches a resource-based permission policy to a CloudTrail event data store, dashboard, or channel. For more information about resource-based policies, see CloudTrail resource-based policy examples in the CloudTrail User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.resourcePolicy.putResourcePolicy({
    xAmzTarget: XAmzTargetPutResourcePolicy.CloudTrail20131101PutResourcePolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type ResourcePolicy.PutResourcePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resourcePolicy
  .putResourcePolicy({ xAmzTarget: XAmzTargetPutResourcePolicy.CloudTrail20131101PutResourcePolicy })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutResourcePolicy](src/models/xamz-target-put-resource-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resourcePolicy.putResourcePolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ResourcePolicy.PutResourcePolicyError](src/resources/resource-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resourcePolicy.putResourcePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ResourcePolicy.PutResourcePolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## TagApi

> Source: [TagApi](src/resources/tag-api.ts)

<details>
<summary><code>addTags(request: TagApi.AddTagsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, TagApi.AddTagsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds one or more tags to a trail, event data store, dashboard, or channel, up to a limit of 50. Overwrites an existing tag's value when a new value is specified for an existing tag key. Tag key names must be unique; you cannot have two keys with the same name but different values. If you specify a key without a value, the tag will be created with the specified key and a value of null. You can tag a trail or event data store that applies to all Amazon Web Services Regions only from the Region in which the trail or event data store was created (also known as its home Region).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tagApi.addTags({ xAmzTarget: XAmzTargetAwsCloudTrailTagApi.CloudTrail20131101AddTags });
} catch (err) {
  // TODO: Handle 'err' of type TagApi.AddTagsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tagApi
  .addTags({ xAmzTarget: XAmzTargetAwsCloudTrailTagApi.CloudTrail20131101AddTags })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsCloudTrailTagApi](src/models/xamz-target-aws-cloud-trail-tag-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tagApi.addTags(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TagApi.AddTagsError](src/resources/tag-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tagApi.addTags(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TagApi.AddTagsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTags(request: TagApi.ListTagsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, TagApi.ListTagsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the tags for the specified trails, event data stores, dashboards, or channels in the current Region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tagApi.listTags({ xAmzTarget: XAmzTargetListTags.CloudTrail20131101ListTags });
} catch (err) {
  // TODO: Handle 'err' of type TagApi.ListTagsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tagApi
  .listTags({ xAmzTarget: XAmzTargetListTags.CloudTrail20131101ListTags })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListTags](src/models/xamz-target-list-tags.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tagApi.listTags(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TagApi.ListTagsError](src/resources/tag-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tagApi.listTags(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TagApi.ListTagsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeTags(request: TagApi.RemoveTagsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, TagApi.RemoveTagsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the specified tags from a trail, event data store, dashboard, or channel.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tagApi.removeTags({ xAmzTarget: XAmzTargetRemoveTags.CloudTrail20131101RemoveTags });
} catch (err) {
  // TODO: Handle 'err' of type TagApi.RemoveTagsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tagApi
  .removeTags({ xAmzTarget: XAmzTargetRemoveTags.CloudTrail20131101RemoveTags })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRemoveTags](src/models/xamz-target-remove-tags.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tagApi.removeTags(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TagApi.RemoveTagsError](src/resources/tag-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tagApi.removeTags(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TagApi.RemoveTagsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Trails

> Source: [Trails](src/resources/trails.ts)

<details>
<summary><code>createTrail(request: Trails.CreateTrailRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Trails.CreateTrailError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a trail that specifies the settings for delivery of log data to an Amazon S3 bucket.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.trails.createTrail({
    xAmzTarget: XAmzTargetAwsCloudTrailTrailsApi.CloudTrail20131101CreateTrail,
  });
} catch (err) {
  // TODO: Handle 'err' of type Trails.CreateTrailError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.trails
  .createTrail({ xAmzTarget: XAmzTargetAwsCloudTrailTrailsApi.CloudTrail20131101CreateTrail })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsCloudTrailTrailsApi](src/models/xamz-target-aws-cloud-trail-trails-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.trails.createTrail(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Trails.CreateTrailError](src/resources/trails.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.trails.createTrail(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Trails.CreateTrailError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteTrail(request: Trails.DeleteTrailRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Trails.DeleteTrailError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a trail. This operation must be called from the Region in which the trail was created. DeleteTrail cannot be called on the shadow trails (replicated trails in other Regions) of a trail that is enabled in all Regions. While deleting a CloudTrail trail is an irreversible action, CloudTrail does not delete log files in the Amazon S3 bucket for that trail, the Amazon S3 bucket itself, or the CloudWatchlog group to which the trail delivers events. Deleting a multi-Region trail will stop logging of events in all Amazon Web Services Regions enabled in your Amazon Web Services account. Deleting a single-Region trail will stop logging of events in that Region only. It will not stop logging of events in other Regions even if the trails in those other Regions have identical names to the deleted trail. For information about account closure and deletion of CloudTrail trails, see https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-account-closure.html.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.trails.deleteTrail({ xAmzTarget: XAmzTargetDeleteTrail.CloudTrail20131101DeleteTrail });
} catch (err) {
  // TODO: Handle 'err' of type Trails.DeleteTrailError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.trails
  .deleteTrail({ xAmzTarget: XAmzTargetDeleteTrail.CloudTrail20131101DeleteTrail })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteTrail](src/models/xamz-target-delete-trail.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.trails.deleteTrail(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Trails.DeleteTrailError](src/resources/trails.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.trails.deleteTrail(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Trails.DeleteTrailError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeTrails(request: Trails.DescribeTrailsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Trails.DescribeTrailsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves settings for one or more trails associated with the current Region for your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.trails.describeTrails({
    xAmzTarget: XAmzTargetDescribeTrails.CloudTrail20131101DescribeTrails,
  });
} catch (err) {
  // TODO: Handle 'err' of type Trails.DescribeTrailsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.trails
  .describeTrails({ xAmzTarget: XAmzTargetDescribeTrails.CloudTrail20131101DescribeTrails })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeTrails](src/models/xamz-target-describe-trails.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.trails.describeTrails(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Trails.DescribeTrailsError](src/resources/trails.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.trails.describeTrails(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Trails.DescribeTrailsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTrail(request: Trails.GetTrailRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Trails.GetTrailError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns settings information for a specified trail.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.trails.getTrail({ xAmzTarget: XAmzTargetGetTrail.CloudTrail20131101GetTrail });
} catch (err) {
  // TODO: Handle 'err' of type Trails.GetTrailError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.trails
  .getTrail({ xAmzTarget: XAmzTargetGetTrail.CloudTrail20131101GetTrail })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetTrail](src/models/xamz-target-get-trail.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.trails.getTrail(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Trails.GetTrailError](src/resources/trails.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.trails.getTrail(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Trails.GetTrailError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTrails(request: Trails.ListTrailsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Trails.ListTrailsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists trails that are in the current account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.trails.listTrails({ xAmzTarget: XAmzTargetListTrails.CloudTrail20131101ListTrails });
} catch (err) {
  // TODO: Handle 'err' of type Trails.ListTrailsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.trails
  .listTrails({ xAmzTarget: XAmzTargetListTrails.CloudTrail20131101ListTrails })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListTrails](src/models/xamz-target-list-trails.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.trails.listTrails(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Trails.ListTrailsError](src/resources/trails.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.trails.listTrails(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Trails.ListTrailsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateTrail(request: Trails.UpdateTrailRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Trails.UpdateTrailError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates trail settings that control what events you are logging, and how to handle log files. Changes to a trail do not require stopping the CloudTrail service. Use this action to designate an existing bucket for log delivery. If the existing bucket has previously been a target for CloudTrail log files, an IAM policy exists for the bucket. UpdateTrail must be called from the Region in which the trail was created; otherwise, an InvalidHomeRegionException is thrown.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.trails.updateTrail({ xAmzTarget: XAmzTargetUpdateTrail.CloudTrail20131101UpdateTrail });
} catch (err) {
  // TODO: Handle 'err' of type Trails.UpdateTrailError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.trails
  .updateTrail({ xAmzTarget: XAmzTargetUpdateTrail.CloudTrail20131101UpdateTrail })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateTrail](src/models/xamz-target-update-trail.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.trails.updateTrail(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Trails.UpdateTrailError](src/resources/trails.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.trails.updateTrail(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Trails.UpdateTrailError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudtrailError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

