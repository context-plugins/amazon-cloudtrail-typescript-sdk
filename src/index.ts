export { AmazonCloudtrailClient } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export type { SecretProvider } from "./core/auth/credentials.js";

export { ChannelApi } from "./resources/channel-api.js";
export { Dashboard } from "./resources/dashboard.js";
export { EventDataStores } from "./resources/event-data-stores.js";
export { Events } from "./resources/events.js";
export { Import } from "./resources/import.js";
export { Operations } from "./resources/operations.js";
export { QueryApi } from "./resources/query-api.js";
export { ResourcePolicy } from "./resources/resource-policy.js";
export { TagApi } from "./resources/tag-api.js";
export { Trails } from "./resources/trails.js";

export { accessDeniedExceptionSchema, type AccessDeniedException } from "./models/access-denied-exception.js";
export {
  accessDeniedExceptionErrorSchema,
  type AccessDeniedExceptionError,
} from "./models/access-denied-exception-error.js";
export {
  accountHasOngoingImportExceptionSchema,
  type AccountHasOngoingImportException,
} from "./models/account-has-ongoing-import-exception.js";
export {
  accountHasOngoingImportExceptionErrorSchema,
  type AccountHasOngoingImportExceptionError,
} from "./models/account-has-ongoing-import-exception-error.js";
export {
  accountNotFoundExceptionSchema,
  type AccountNotFoundException,
} from "./models/account-not-found-exception.js";
export {
  accountNotFoundExceptionErrorSchema,
  type AccountNotFoundExceptionError,
} from "./models/account-not-found-exception-error.js";
export {
  accountNotRegisteredExceptionSchema,
  type AccountNotRegisteredException,
} from "./models/account-not-registered-exception.js";
export {
  accountNotRegisteredExceptionErrorSchema,
  type AccountNotRegisteredExceptionError,
} from "./models/account-not-registered-exception-error.js";
export {
  accountRegisteredExceptionSchema,
  type AccountRegisteredException,
} from "./models/account-registered-exception.js";
export {
  accountRegisteredExceptionErrorSchema,
  type AccountRegisteredExceptionError,
} from "./models/account-registered-exception-error.js";
export { addTagsRequestSchema, type AddTagsRequest } from "./models/add-tags-request.js";
export { advancedEventSelectorSchema, type AdvancedEventSelector } from "./models/advanced-event-selector.js";
export { advancedFieldSelectorSchema, type AdvancedFieldSelector } from "./models/advanced-field-selector.js";
export {
  aggregationConfigurationSchema,
  type AggregationConfiguration,
} from "./models/aggregation-configuration.js";
export { AttributeKey, attributeKeySchema } from "./models/attribute-key.js";
export { auditEventSchema, type AuditEvent } from "./models/audit-event.js";
export {
  auditEventResultEntrySchema,
  type AuditEventResultEntry,
} from "./models/audit-event-result-entry.js";
export { BillingMode, billingModeSchema } from "./models/billing-mode.js";
export {
  BillingModeUpdateEventDataStoreRequest,
  billingModeUpdateEventDataStoreRequestSchema,
} from "./models/billing-mode-update-event-data-store-request.js";
export {
  BillingModeVariantFrcsmb,
  billingModeVariantFrcsmbSchema,
} from "./models/billing-mode-variant-frcsmb.js";
export { cancelQueryRequestSchema, type CancelQueryRequest } from "./models/cancel-query-request.js";
export { cancelQueryResponseSchema, type CancelQueryResponse } from "./models/cancel-query-response.js";
export { channelSchema, type Channel } from "./models/channel.js";
export {
  channelArnInvalidExceptionSchema,
  type ChannelArnInvalidException,
} from "./models/channel-arn-invalid-exception.js";
export {
  channelArnInvalidExceptionErrorSchema,
  type ChannelArnInvalidExceptionError,
} from "./models/channel-arn-invalid-exception-error.js";
export {
  channelAlreadyExistsExceptionSchema,
  type ChannelAlreadyExistsException,
} from "./models/channel-already-exists-exception.js";
export {
  channelAlreadyExistsExceptionErrorSchema,
  type ChannelAlreadyExistsExceptionError,
} from "./models/channel-already-exists-exception-error.js";
export {
  channelExistsForEdsExceptionSchema,
  type ChannelExistsForEdsException,
} from "./models/channel-exists-for-eds-exception.js";
export {
  channelExistsForEdsExceptionErrorSchema,
  type ChannelExistsForEdsExceptionError,
} from "./models/channel-exists-for-eds-exception-error.js";
export {
  channelInsufficientPermissionSchema,
  type ChannelInsufficientPermission,
} from "./models/channel-insufficient-permission.js";
export {
  channelInsufficientPermissionErrorSchema,
  type ChannelInsufficientPermissionError,
} from "./models/channel-insufficient-permission-error.js";
export {
  channelNotFoundExceptionSchema,
  type ChannelNotFoundException,
} from "./models/channel-not-found-exception.js";
export {
  channelNotFoundExceptionErrorSchema,
  type ChannelNotFoundExceptionError,
} from "./models/channel-not-found-exception-error.js";
export {
  cloudTrailArnInvalidExceptionSchema,
  type CloudTrailArnInvalidException,
} from "./models/cloud-trail-arn-invalid-exception.js";
export {
  cloudTrailArnInvalidExceptionErrorSchema,
  type CloudTrailArnInvalidExceptionError,
} from "./models/cloud-trail-arn-invalid-exception-error.js";
export {
  cloudTrailAccessNotEnabledExceptionSchema,
  type CloudTrailAccessNotEnabledException,
} from "./models/cloud-trail-access-not-enabled-exception.js";
export {
  cloudTrailAccessNotEnabledExceptionErrorSchema,
  type CloudTrailAccessNotEnabledExceptionError,
} from "./models/cloud-trail-access-not-enabled-exception-error.js";
export { conflictExceptionSchema, type ConflictException } from "./models/conflict-exception.js";
export {
  conflictExceptionErrorSchema,
  type ConflictExceptionError,
} from "./models/conflict-exception-error.js";
export { contextKeySelectorSchema, type ContextKeySelector } from "./models/context-key-selector.js";
export { createChannelRequestSchema, type CreateChannelRequest } from "./models/create-channel-request.js";
export { createChannelResponseSchema, type CreateChannelResponse } from "./models/create-channel-response.js";
export {
  createDashboardRequestSchema,
  type CreateDashboardRequest,
} from "./models/create-dashboard-request.js";
export {
  createDashboardResponseSchema,
  type CreateDashboardResponse,
} from "./models/create-dashboard-response.js";
export {
  createEventDataStoreRequestSchema,
  type CreateEventDataStoreRequest,
} from "./models/create-event-data-store-request.js";
export {
  createEventDataStoreResponseSchema,
  type CreateEventDataStoreResponse,
} from "./models/create-event-data-store-response.js";
export { createTrailRequestSchema, type CreateTrailRequest } from "./models/create-trail-request.js";
export { createTrailResponseSchema, type CreateTrailResponse } from "./models/create-trail-response.js";
export { dashboardDetailSchema, type DashboardDetail } from "./models/dashboard-detail.js";
export { dataResourceSchema, type DataResource } from "./models/data-resource.js";
export { DataType, dataTypeSchema } from "./models/data-type.js";
export { deleteChannelRequestSchema, type DeleteChannelRequest } from "./models/delete-channel-request.js";
export {
  deleteDashboardRequestSchema,
  type DeleteDashboardRequest,
} from "./models/delete-dashboard-request.js";
export {
  deleteEventDataStoreRequestSchema,
  type DeleteEventDataStoreRequest,
} from "./models/delete-event-data-store-request.js";
export {
  deleteResourcePolicyRequestSchema,
  type DeleteResourcePolicyRequest,
} from "./models/delete-resource-policy-request.js";
export { deleteTrailRequestSchema, type DeleteTrailRequest } from "./models/delete-trail-request.js";
export { DeliveryStatus, deliveryStatusSchema } from "./models/delivery-status.js";
export {
  deregisterOrganizationDelegatedAdminRequestSchema,
  type DeregisterOrganizationDelegatedAdminRequest,
} from "./models/deregister-organization-delegated-admin-request.js";
export { describeQueryRequestSchema, type DescribeQueryRequest } from "./models/describe-query-request.js";
export { describeQueryResponseSchema, type DescribeQueryResponse } from "./models/describe-query-response.js";
export { describeTrailsRequestSchema, type DescribeTrailsRequest } from "./models/describe-trails-request.js";
export {
  describeTrailsResponseSchema,
  type DescribeTrailsResponse,
} from "./models/describe-trails-response.js";
export { destinationSchema, type Destination } from "./models/destination.js";
export {
  disableFederationRequestSchema,
  type DisableFederationRequest,
} from "./models/disable-federation-request.js";
export {
  disableFederationResponseSchema,
  type DisableFederationResponse,
} from "./models/disable-federation-response.js";
export {
  enableFederationRequestSchema,
  type EnableFederationRequest,
} from "./models/enable-federation-request.js";
export {
  enableFederationResponseSchema,
  type EnableFederationResponse,
} from "./models/enable-federation-response.js";
export { eventSchema, type Event } from "./models/event.js";
export { EventCategory, eventCategorySchema } from "./models/event-category.js";
export {
  EventCategoryAwsCloudTrailOperationsApi,
  eventCategoryAwsCloudTrailOperationsApiSchema,
} from "./models/event-category-aws-cloud-trail-operations-api.js";
export {
  EventCategoryLookupEventsRequest,
  eventCategoryLookupEventsRequestSchema,
} from "./models/event-category-lookup-events-request.js";
export { eventDataStoreSchema, type EventDataStore } from "./models/event-data-store.js";
export {
  eventDataStoreArnInvalidExceptionSchema,
  type EventDataStoreArnInvalidException,
} from "./models/event-data-store-arn-invalid-exception.js";
export {
  eventDataStoreArnInvalidExceptionErrorSchema,
  type EventDataStoreArnInvalidExceptionError,
} from "./models/event-data-store-arn-invalid-exception-error.js";
export {
  eventDataStoreNotFoundExceptionSchema,
  type EventDataStoreNotFoundException,
} from "./models/event-data-store-not-found-exception.js";
export {
  eventDataStoreNotFoundExceptionErrorSchema,
  type EventDataStoreNotFoundExceptionError,
} from "./models/event-data-store-not-found-exception-error.js";
export { eventSelectorSchema, type EventSelector } from "./models/event-selector.js";
export { FederationStatus, federationStatusSchema } from "./models/federation-status.js";
export {
  FederationStatusAwsCloudTrailOperationsApi,
  federationStatusAwsCloudTrailOperationsApiSchema,
} from "./models/federation-status-aws-cloud-trail-operations-api.js";
export { generateQueryRequestSchema, type GenerateQueryRequest } from "./models/generate-query-request.js";
export { generateQueryResponseSchema, type GenerateQueryResponse } from "./models/generate-query-response.js";
export { getChannelRequestSchema, type GetChannelRequest } from "./models/get-channel-request.js";
export { getChannelResponseSchema, type GetChannelResponse } from "./models/get-channel-response.js";
export { getDashboardRequestSchema, type GetDashboardRequest } from "./models/get-dashboard-request.js";
export { getDashboardResponseSchema, type GetDashboardResponse } from "./models/get-dashboard-response.js";
export {
  getEventConfigurationRequestSchema,
  type GetEventConfigurationRequest,
} from "./models/get-event-configuration-request.js";
export {
  getEventConfigurationResponseSchema,
  type GetEventConfigurationResponse,
} from "./models/get-event-configuration-response.js";
export {
  getEventDataStoreRequestSchema,
  type GetEventDataStoreRequest,
} from "./models/get-event-data-store-request.js";
export {
  getEventDataStoreResponseSchema,
  type GetEventDataStoreResponse,
} from "./models/get-event-data-store-response.js";
export {
  getEventSelectorsRequestSchema,
  type GetEventSelectorsRequest,
} from "./models/get-event-selectors-request.js";
export {
  getEventSelectorsResponseSchema,
  type GetEventSelectorsResponse,
} from "./models/get-event-selectors-response.js";
export { getImportRequestSchema, type GetImportRequest } from "./models/get-import-request.js";
export { getImportResponseSchema, type GetImportResponse } from "./models/get-import-response.js";
export {
  getInsightSelectorsRequestSchema,
  type GetInsightSelectorsRequest,
} from "./models/get-insight-selectors-request.js";
export {
  getInsightSelectorsResponseSchema,
  type GetInsightSelectorsResponse,
} from "./models/get-insight-selectors-response.js";
export {
  getQueryResultsRequestSchema,
  type GetQueryResultsRequest,
} from "./models/get-query-results-request.js";
export {
  getQueryResultsResponseSchema,
  type GetQueryResultsResponse,
} from "./models/get-query-results-response.js";
export {
  getResourcePolicyRequestSchema,
  type GetResourcePolicyRequest,
} from "./models/get-resource-policy-request.js";
export {
  getResourcePolicyResponseSchema,
  type GetResourcePolicyResponse,
} from "./models/get-resource-policy-response.js";
export { getTrailRequestSchema, type GetTrailRequest } from "./models/get-trail-request.js";
export { getTrailResponseSchema, type GetTrailResponse } from "./models/get-trail-response.js";
export {
  getTrailStatusRequestSchema,
  type GetTrailStatusRequest,
} from "./models/get-trail-status-request.js";
export {
  getTrailStatusResponseSchema,
  type GetTrailStatusResponse,
} from "./models/get-trail-status-response.js";
export {
  importFailureListItemSchema,
  type ImportFailureListItem,
} from "./models/import-failure-list-item.js";
export {
  importNotFoundExceptionSchema,
  type ImportNotFoundException,
} from "./models/import-not-found-exception.js";
export {
  importNotFoundExceptionErrorSchema,
  type ImportNotFoundExceptionError,
} from "./models/import-not-found-exception-error.js";
export { importSourceSchema, type ImportSource } from "./models/import-source.js";
export { importStatisticsSchema, type ImportStatistics } from "./models/import-statistics.js";
export { ImportStatus, importStatusSchema } from "./models/import-status.js";
export {
  ImportStatusStartImportResponse,
  importStatusStartImportResponseSchema,
} from "./models/import-status-start-import-response.js";
export { importsListItemSchema, type ImportsListItem } from "./models/imports-list-item.js";
export {
  inactiveEventDataStoreExceptionSchema,
  type InactiveEventDataStoreException,
} from "./models/inactive-event-data-store-exception.js";
export {
  inactiveEventDataStoreExceptionErrorSchema,
  type InactiveEventDataStoreExceptionError,
} from "./models/inactive-event-data-store-exception-error.js";
export { ingestionStatusSchema, type IngestionStatus } from "./models/ingestion-status.js";
export { insightSelectorSchema, type InsightSelector } from "./models/insight-selector.js";
export { InsightType, insightTypeSchema } from "./models/insight-type.js";
export {
  InsightTypeVariantYaqqdq,
  insightTypeVariantYaqqdqSchema,
} from "./models/insight-type-variant-yaqqdq.js";
export {
  insufficientS3BucketPolicyExceptionSchema,
  type InsufficientS3BucketPolicyException,
} from "./models/insufficient-s3-bucket-policy-exception.js";
export {
  insufficientS3BucketPolicyExceptionErrorSchema,
  type InsufficientS3BucketPolicyExceptionError,
} from "./models/insufficient-s3-bucket-policy-exception-error.js";
export {
  invalidEventCategoryExceptionSchema,
  type InvalidEventCategoryException,
} from "./models/invalid-event-category-exception.js";
export {
  invalidEventCategoryExceptionErrorSchema,
  type InvalidEventCategoryExceptionError,
} from "./models/invalid-event-category-exception-error.js";
export {
  invalidMaxResultsExceptionSchema,
  type InvalidMaxResultsException,
} from "./models/invalid-max-results-exception.js";
export {
  invalidMaxResultsExceptionErrorSchema,
  type InvalidMaxResultsExceptionError,
} from "./models/invalid-max-results-exception-error.js";
export {
  invalidNextTokenExceptionSchema,
  type InvalidNextTokenException,
} from "./models/invalid-next-token-exception.js";
export {
  invalidNextTokenExceptionErrorSchema,
  type InvalidNextTokenExceptionError,
} from "./models/invalid-next-token-exception-error.js";
export {
  invalidParameterExceptionSchema,
  type InvalidParameterException,
} from "./models/invalid-parameter-exception.js";
export {
  invalidParameterExceptionErrorSchema,
  type InvalidParameterExceptionError,
} from "./models/invalid-parameter-exception-error.js";
export {
  invalidTimeRangeExceptionSchema,
  type InvalidTimeRangeException,
} from "./models/invalid-time-range-exception.js";
export {
  invalidTimeRangeExceptionErrorSchema,
  type InvalidTimeRangeExceptionError,
} from "./models/invalid-time-range-exception-error.js";
export { listChannelsRequestSchema, type ListChannelsRequest } from "./models/list-channels-request.js";
export { listChannelsResponseSchema, type ListChannelsResponse } from "./models/list-channels-response.js";
export { listDashboardsRequestSchema, type ListDashboardsRequest } from "./models/list-dashboards-request.js";
export {
  listDashboardsResponseSchema,
  type ListDashboardsResponse,
} from "./models/list-dashboards-response.js";
export {
  listEventDataStoresRequestSchema,
  type ListEventDataStoresRequest,
} from "./models/list-event-data-stores-request.js";
export {
  listEventDataStoresResponseSchema,
  type ListEventDataStoresResponse,
} from "./models/list-event-data-stores-response.js";
export {
  listImportFailuresRequestSchema,
  type ListImportFailuresRequest,
} from "./models/list-import-failures-request.js";
export {
  listImportFailuresResponseSchema,
  type ListImportFailuresResponse,
} from "./models/list-import-failures-response.js";
export { listImportsRequestSchema, type ListImportsRequest } from "./models/list-imports-request.js";
export { listImportsResponseSchema, type ListImportsResponse } from "./models/list-imports-response.js";
export {
  listInsightsDataRequestSchema,
  type ListInsightsDataRequest,
} from "./models/list-insights-data-request.js";
export {
  listInsightsDataResponseSchema,
  type ListInsightsDataResponse,
} from "./models/list-insights-data-response.js";
export {
  listInsightsMetricDataRequestSchema,
  type ListInsightsMetricDataRequest,
} from "./models/list-insights-metric-data-request.js";
export {
  listInsightsMetricDataResponseSchema,
  type ListInsightsMetricDataResponse,
} from "./models/list-insights-metric-data-response.js";
export {
  listPublicKeysRequestSchema,
  type ListPublicKeysRequest,
} from "./models/list-public-keys-request.js";
export {
  listPublicKeysResponseSchema,
  type ListPublicKeysResponse,
} from "./models/list-public-keys-response.js";
export { listQueriesRequestSchema, type ListQueriesRequest } from "./models/list-queries-request.js";
export { listQueriesResponseSchema, type ListQueriesResponse } from "./models/list-queries-response.js";
export { listTagsRequestSchema, type ListTagsRequest } from "./models/list-tags-request.js";
export { listTagsResponseSchema, type ListTagsResponse } from "./models/list-tags-response.js";
export { listTrailsRequestSchema, type ListTrailsRequest } from "./models/list-trails-request.js";
export { listTrailsResponseSchema, type ListTrailsResponse } from "./models/list-trails-response.js";
export { lookupAttributeSchema, type LookupAttribute } from "./models/lookup-attribute.js";
export { lookupEventsRequestSchema, type LookupEventsRequest } from "./models/lookup-events-request.js";
export {
  lookupEventsRequestAwsCloudTrailOperationsApiSchema,
  type LookupEventsRequestAwsCloudTrailOperationsApi,
} from "./models/lookup-events-request-aws-cloud-trail-operations-api.js";
export { lookupEventsResponseSchema, type LookupEventsResponse } from "./models/lookup-events-response.js";
export {
  maxConcurrentQueriesExceptionSchema,
  type MaxConcurrentQueriesException,
} from "./models/max-concurrent-queries-exception.js";
export {
  maxConcurrentQueriesExceptionErrorSchema,
  type MaxConcurrentQueriesExceptionError,
} from "./models/max-concurrent-queries-exception-error.js";
export { MaxEventSize, maxEventSizeSchema } from "./models/max-event-size.js";
export {
  MaxEventSizePutEventConfigurationRequest,
  maxEventSizePutEventConfigurationRequestSchema,
} from "./models/max-event-size-put-event-configuration-request.js";
export {
  noManagementAccountSlrExistsExceptionSchema,
  type NoManagementAccountSlrExistsException,
} from "./models/no-management-account-slr-exists-exception.js";
export {
  noManagementAccountSlrExistsExceptionErrorSchema,
  type NoManagementAccountSlrExistsExceptionError,
} from "./models/no-management-account-slr-exists-exception-error.js";
export {
  notOrganizationManagementAccountExceptionSchema,
  type NotOrganizationManagementAccountException,
} from "./models/not-organization-management-account-exception.js";
export {
  notOrganizationManagementAccountExceptionErrorSchema,
  type NotOrganizationManagementAccountExceptionError,
} from "./models/not-organization-management-account-exception-error.js";
export {
  operationNotPermittedExceptionSchema,
  type OperationNotPermittedException,
} from "./models/operation-not-permitted-exception.js";
export {
  operationNotPermittedExceptionErrorSchema,
  type OperationNotPermittedExceptionError,
} from "./models/operation-not-permitted-exception-error.js";
export {
  organizationsNotInUseExceptionSchema,
  type OrganizationsNotInUseException,
} from "./models/organizations-not-in-use-exception.js";
export {
  organizationsNotInUseExceptionErrorSchema,
  type OrganizationsNotInUseExceptionError,
} from "./models/organizations-not-in-use-exception-error.js";
export { partitionKeySchema, type PartitionKey } from "./models/partition-key.js";
export { publicKeySchema, type PublicKey } from "./models/public-key.js";
export {
  putAuditEventsRequestSchema,
  type PutAuditEventsRequest,
} from "./models/put-audit-events-request.js";
export {
  putAuditEventsResponseSchema,
  type PutAuditEventsResponse,
} from "./models/put-audit-events-response.js";
export {
  putEventConfigurationRequestSchema,
  type PutEventConfigurationRequest,
} from "./models/put-event-configuration-request.js";
export {
  putEventConfigurationResponseSchema,
  type PutEventConfigurationResponse,
} from "./models/put-event-configuration-response.js";
export {
  putEventSelectorsRequestSchema,
  type PutEventSelectorsRequest,
} from "./models/put-event-selectors-request.js";
export {
  putEventSelectorsResponseSchema,
  type PutEventSelectorsResponse,
} from "./models/put-event-selectors-response.js";
export {
  putInsightSelectorsRequestSchema,
  type PutInsightSelectorsRequest,
} from "./models/put-insight-selectors-request.js";
export {
  putInsightSelectorsResponseSchema,
  type PutInsightSelectorsResponse,
} from "./models/put-insight-selectors-response.js";
export {
  putResourcePolicyRequestSchema,
  type PutResourcePolicyRequest,
} from "./models/put-resource-policy-request.js";
export {
  putResourcePolicyResponseSchema,
  type PutResourcePolicyResponse,
} from "./models/put-resource-policy-response.js";
export { querySchema, type Query } from "./models/query.js";
export { queryStatisticsSchema, type QueryStatistics } from "./models/query-statistics.js";
export {
  queryStatisticsForDescribeQuerySchema,
  type QueryStatisticsForDescribeQuery,
} from "./models/query-statistics-for-describe-query.js";
export { QueryStatus, queryStatusSchema } from "./models/query-status.js";
export {
  QueryStatusAwsCloudTrailQueryApi,
  queryStatusAwsCloudTrailQueryApiSchema,
} from "./models/query-status-aws-cloud-trail-query-api.js";
export {
  QueryStatusDescribeQueryResponse,
  queryStatusDescribeQueryResponseSchema,
} from "./models/query-status-describe-query-response.js";
export {
  QueryStatusListQueriesRequest,
  queryStatusListQueriesRequestSchema,
} from "./models/query-status-list-queries-request.js";
export { QueryStatusQuery, queryStatusQuerySchema } from "./models/query-status-query.js";
export { ReadWriteType, readWriteTypeSchema } from "./models/read-write-type.js";
export { refreshScheduleSchema, type RefreshSchedule } from "./models/refresh-schedule.js";
export {
  refreshScheduleFrequencySchema,
  type RefreshScheduleFrequency,
} from "./models/refresh-schedule-frequency.js";
export {
  registerOrganizationDelegatedAdminRequestSchema,
  type RegisterOrganizationDelegatedAdminRequest,
} from "./models/register-organization-delegated-admin-request.js";
export { removeTagsRequestSchema, type RemoveTagsRequest } from "./models/remove-tags-request.js";
export { requestWidgetSchema, type RequestWidget } from "./models/request-widget.js";
export { resourceSchema, type Resource } from "./models/resource.js";
export {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "./models/resource-not-found-exception.js";
export {
  resourceNotFoundExceptionErrorSchema,
  type ResourceNotFoundExceptionError,
} from "./models/resource-not-found-exception-error.js";
export {
  resourcePolicyNotFoundExceptionSchema,
  type ResourcePolicyNotFoundException,
} from "./models/resource-policy-not-found-exception.js";
export {
  resourcePolicyNotFoundExceptionErrorSchema,
  type ResourcePolicyNotFoundExceptionError,
} from "./models/resource-policy-not-found-exception-error.js";
export { resourceTagSchema, type ResourceTag } from "./models/resource-tag.js";
export {
  restoreEventDataStoreRequestSchema,
  type RestoreEventDataStoreRequest,
} from "./models/restore-event-data-store-request.js";
export {
  restoreEventDataStoreResponseSchema,
  type RestoreEventDataStoreResponse,
} from "./models/restore-event-data-store-response.js";
export { resultErrorEntrySchema, type ResultErrorEntry } from "./models/result-error-entry.js";
export {
  s3BucketDoesNotExistExceptionSchema,
  type S3BucketDoesNotExistException,
} from "./models/s3-bucket-does-not-exist-exception.js";
export {
  s3BucketDoesNotExistExceptionErrorSchema,
  type S3BucketDoesNotExistExceptionError,
} from "./models/s3-bucket-does-not-exist-exception-error.js";
export { s3ImportSourceSchema, type S3ImportSource } from "./models/s3-import-source.js";
export {
  searchSampleQueriesRequestSchema,
  type SearchSampleQueriesRequest,
} from "./models/search-sample-queries-request.js";
export {
  searchSampleQueriesResponseSchema,
  type SearchSampleQueriesResponse,
} from "./models/search-sample-queries-response.js";
export {
  searchSampleQueriesSearchResultSchema,
  type SearchSampleQueriesSearchResult,
} from "./models/search-sample-queries-search-result.js";
export { sourceConfigSchema, type SourceConfig } from "./models/source-config.js";
export {
  startDashboardRefreshRequestSchema,
  type StartDashboardRefreshRequest,
} from "./models/start-dashboard-refresh-request.js";
export {
  startDashboardRefreshResponseSchema,
  type StartDashboardRefreshResponse,
} from "./models/start-dashboard-refresh-response.js";
export {
  startEventDataStoreIngestionRequestSchema,
  type StartEventDataStoreIngestionRequest,
} from "./models/start-event-data-store-ingestion-request.js";
export { startImportRequestSchema, type StartImportRequest } from "./models/start-import-request.js";
export { startImportResponseSchema, type StartImportResponse } from "./models/start-import-response.js";
export { startLoggingRequestSchema, type StartLoggingRequest } from "./models/start-logging-request.js";
export { startQueryRequestSchema, type StartQueryRequest } from "./models/start-query-request.js";
export { startQueryResponseSchema, type StartQueryResponse } from "./models/start-query-response.js";
export { Status, statusSchema } from "./models/status.js";
export {
  StatusAwsCloudTrailEventDataStoresApi,
  statusAwsCloudTrailEventDataStoresApiSchema,
} from "./models/status-aws-cloud-trail-event-data-stores-api.js";
export {
  StatusAwsCloudTrailOperationsApi,
  statusAwsCloudTrailOperationsApiSchema,
} from "./models/status-aws-cloud-trail-operations-api.js";
export {
  StatusGetDashboardResponse,
  statusGetDashboardResponseSchema,
} from "./models/status-get-dashboard-response.js";
export {
  StatusRestoreEventDataStoreResponse,
  statusRestoreEventDataStoreResponseSchema,
} from "./models/status-restore-event-data-store-response.js";
export { StatusVariantRnmrbt, statusVariantRnmrbtSchema } from "./models/status-variant-rnmrbt.js";
export {
  stopEventDataStoreIngestionRequestSchema,
  type StopEventDataStoreIngestionRequest,
} from "./models/stop-event-data-store-ingestion-request.js";
export { stopImportRequestSchema, type StopImportRequest } from "./models/stop-import-request.js";
export { stopImportResponseSchema, type StopImportResponse } from "./models/stop-import-response.js";
export { stopLoggingRequestSchema, type StopLoggingRequest } from "./models/stop-logging-request.js";
export { tagSchema, type Tag } from "./models/tag.js";
export { Template, templateSchema } from "./models/template.js";
export { throttlingExceptionSchema, type ThrottlingException } from "./models/throttling-exception.js";
export {
  throttlingExceptionErrorSchema,
  type ThrottlingExceptionError,
} from "./models/throttling-exception-error.js";
export { trailSchema, type Trail } from "./models/trail.js";
export { trailInfoSchema, type TrailInfo } from "./models/trail-info.js";
export {
  trailNotFoundExceptionSchema,
  type TrailNotFoundException,
} from "./models/trail-not-found-exception.js";
export {
  trailNotFoundExceptionErrorSchema,
  type TrailNotFoundExceptionError,
} from "./models/trail-not-found-exception-error.js";
export { Type, typeSchema } from "./models/type.js";
export {
  TypeAwsCloudTrailDashboardApi,
  typeAwsCloudTrailDashboardApiSchema,
} from "./models/type-aws-cloud-trail-dashboard-api.js";
export {
  TypeAwsCloudTrailOperationsApi,
  typeAwsCloudTrailOperationsApiSchema,
} from "./models/type-aws-cloud-trail-operations-api.js";
export {
  TypeListDashboardsRequest,
  typeListDashboardsRequestSchema,
} from "./models/type-list-dashboards-request.js";
export { TypeVariantTmprsn, typeVariantTmprsnSchema } from "./models/type-variant-tmprsn.js";
export { Unit, unitSchema } from "./models/unit.js";
export {
  unsupportedOperationExceptionSchema,
  type UnsupportedOperationException,
} from "./models/unsupported-operation-exception.js";
export {
  unsupportedOperationExceptionErrorSchema,
  type UnsupportedOperationExceptionError,
} from "./models/unsupported-operation-exception-error.js";
export { updateChannelRequestSchema, type UpdateChannelRequest } from "./models/update-channel-request.js";
export { updateChannelResponseSchema, type UpdateChannelResponse } from "./models/update-channel-response.js";
export {
  updateDashboardRequestSchema,
  type UpdateDashboardRequest,
} from "./models/update-dashboard-request.js";
export {
  updateDashboardResponseSchema,
  type UpdateDashboardResponse,
} from "./models/update-dashboard-response.js";
export {
  updateEventDataStoreRequestSchema,
  type UpdateEventDataStoreRequest,
} from "./models/update-event-data-store-request.js";
export {
  updateEventDataStoreResponseSchema,
  type UpdateEventDataStoreResponse,
} from "./models/update-event-data-store-response.js";
export { updateTrailRequestSchema, type UpdateTrailRequest } from "./models/update-trail-request.js";
export { updateTrailResponseSchema, type UpdateTrailResponse } from "./models/update-trail-response.js";
export { widgetSchema, type Widget } from "./models/widget.js";
export { XAmzTarget, xAmzTargetSchema } from "./models/xamz-target.js";
export {
  XAmzTargetAwsCloudTrailDashboardApi,
  xAmzTargetAwsCloudTrailDashboardApiSchema,
} from "./models/xamz-target-aws-cloud-trail-dashboard-api.js";
export {
  XAmzTargetAwsCloudTrailEventDataStoresApi,
  xAmzTargetAwsCloudTrailEventDataStoresApiSchema,
} from "./models/xamz-target-aws-cloud-trail-event-data-stores-api.js";
export {
  XAmzTargetAwsCloudTrailEventsApi,
  xAmzTargetAwsCloudTrailEventsApiSchema,
} from "./models/xamz-target-aws-cloud-trail-events-api.js";
export {
  XAmzTargetAwsCloudTrailImportApi,
  xAmzTargetAwsCloudTrailImportApiSchema,
} from "./models/xamz-target-aws-cloud-trail-import-api.js";
export {
  XAmzTargetAwsCloudTrailQueryApi,
  xAmzTargetAwsCloudTrailQueryApiSchema,
} from "./models/xamz-target-aws-cloud-trail-query-api.js";
export {
  XAmzTargetAwsCloudTrailResourcePolicyApi,
  xAmzTargetAwsCloudTrailResourcePolicyApiSchema,
} from "./models/xamz-target-aws-cloud-trail-resource-policy-api.js";
export {
  XAmzTargetAwsCloudTrailTagApi,
  xAmzTargetAwsCloudTrailTagApiSchema,
} from "./models/xamz-target-aws-cloud-trail-tag-api.js";
export {
  XAmzTargetAwsCloudTrailTrailsApi,
  xAmzTargetAwsCloudTrailTrailsApiSchema,
} from "./models/xamz-target-aws-cloud-trail-trails-api.js";
export {
  XAmzTargetDeleteChannel,
  xAmzTargetDeleteChannelSchema,
} from "./models/xamz-target-delete-channel.js";
export {
  XAmzTargetDeleteDashboard,
  xAmzTargetDeleteDashboardSchema,
} from "./models/xamz-target-delete-dashboard.js";
export {
  XAmzTargetDeleteEventDataStore,
  xAmzTargetDeleteEventDataStoreSchema,
} from "./models/xamz-target-delete-event-data-store.js";
export { XAmzTargetDeleteTrail, xAmzTargetDeleteTrailSchema } from "./models/xamz-target-delete-trail.js";
export {
  XAmzTargetDeregisterOrganizationDelegatedAdmin,
  xAmzTargetDeregisterOrganizationDelegatedAdminSchema,
} from "./models/xamz-target-deregister-organization-delegated-admin.js";
export {
  XAmzTargetDescribeQuery,
  xAmzTargetDescribeQuerySchema,
} from "./models/xamz-target-describe-query.js";
export {
  XAmzTargetDescribeTrails,
  xAmzTargetDescribeTrailsSchema,
} from "./models/xamz-target-describe-trails.js";
export {
  XAmzTargetDisableFederation,
  xAmzTargetDisableFederationSchema,
} from "./models/xamz-target-disable-federation.js";
export {
  XAmzTargetEnableFederation,
  xAmzTargetEnableFederationSchema,
} from "./models/xamz-target-enable-federation.js";
export {
  XAmzTargetGenerateQuery,
  xAmzTargetGenerateQuerySchema,
} from "./models/xamz-target-generate-query.js";
export { XAmzTargetGetChannel, xAmzTargetGetChannelSchema } from "./models/xamz-target-get-channel.js";
export { XAmzTargetGetDashboard, xAmzTargetGetDashboardSchema } from "./models/xamz-target-get-dashboard.js";
export {
  XAmzTargetGetEventConfiguration,
  xAmzTargetGetEventConfigurationSchema,
} from "./models/xamz-target-get-event-configuration.js";
export {
  XAmzTargetGetEventDataStore,
  xAmzTargetGetEventDataStoreSchema,
} from "./models/xamz-target-get-event-data-store.js";
export {
  XAmzTargetGetEventSelectors,
  xAmzTargetGetEventSelectorsSchema,
} from "./models/xamz-target-get-event-selectors.js";
export {
  XAmzTargetGetInsightSelectors,
  xAmzTargetGetInsightSelectorsSchema,
} from "./models/xamz-target-get-insight-selectors.js";
export {
  XAmzTargetGetQueryResults,
  xAmzTargetGetQueryResultsSchema,
} from "./models/xamz-target-get-query-results.js";
export {
  XAmzTargetGetResourcePolicy,
  xAmzTargetGetResourcePolicySchema,
} from "./models/xamz-target-get-resource-policy.js";
export { XAmzTargetGetTrail, xAmzTargetGetTrailSchema } from "./models/xamz-target-get-trail.js";
export {
  XAmzTargetGetTrailStatus,
  xAmzTargetGetTrailStatusSchema,
} from "./models/xamz-target-get-trail-status.js";
export { XAmzTargetListChannels, xAmzTargetListChannelsSchema } from "./models/xamz-target-list-channels.js";
export {
  XAmzTargetListDashboards,
  xAmzTargetListDashboardsSchema,
} from "./models/xamz-target-list-dashboards.js";
export {
  XAmzTargetListEventDataStores,
  xAmzTargetListEventDataStoresSchema,
} from "./models/xamz-target-list-event-data-stores.js";
export {
  XAmzTargetListImportFailures,
  xAmzTargetListImportFailuresSchema,
} from "./models/xamz-target-list-import-failures.js";
export { XAmzTargetListImports, xAmzTargetListImportsSchema } from "./models/xamz-target-list-imports.js";
export {
  XAmzTargetListInsightsData,
  xAmzTargetListInsightsDataSchema,
} from "./models/xamz-target-list-insights-data.js";
export {
  XAmzTargetListInsightsMetricData,
  xAmzTargetListInsightsMetricDataSchema,
} from "./models/xamz-target-list-insights-metric-data.js";
export {
  XAmzTargetListPublicKeys,
  xAmzTargetListPublicKeysSchema,
} from "./models/xamz-target-list-public-keys.js";
export { XAmzTargetListQueries, xAmzTargetListQueriesSchema } from "./models/xamz-target-list-queries.js";
export { XAmzTargetListTags, xAmzTargetListTagsSchema } from "./models/xamz-target-list-tags.js";
export { XAmzTargetListTrails, xAmzTargetListTrailsSchema } from "./models/xamz-target-list-trails.js";
export {
  XAmzTargetPutEventConfiguration,
  xAmzTargetPutEventConfigurationSchema,
} from "./models/xamz-target-put-event-configuration.js";
export {
  XAmzTargetPutEventSelectors,
  xAmzTargetPutEventSelectorsSchema,
} from "./models/xamz-target-put-event-selectors.js";
export {
  XAmzTargetPutInsightSelectors,
  xAmzTargetPutInsightSelectorsSchema,
} from "./models/xamz-target-put-insight-selectors.js";
export {
  XAmzTargetPutResourcePolicy,
  xAmzTargetPutResourcePolicySchema,
} from "./models/xamz-target-put-resource-policy.js";
export {
  XAmzTargetRegisterOrganizationDelegatedAdmin,
  xAmzTargetRegisterOrganizationDelegatedAdminSchema,
} from "./models/xamz-target-register-organization-delegated-admin.js";
export { XAmzTargetRemoveTags, xAmzTargetRemoveTagsSchema } from "./models/xamz-target-remove-tags.js";
export {
  XAmzTargetRestoreEventDataStore,
  xAmzTargetRestoreEventDataStoreSchema,
} from "./models/xamz-target-restore-event-data-store.js";
export {
  XAmzTargetSearchSampleQueries,
  xAmzTargetSearchSampleQueriesSchema,
} from "./models/xamz-target-search-sample-queries.js";
export {
  XAmzTargetStartDashboardRefresh,
  xAmzTargetStartDashboardRefreshSchema,
} from "./models/xamz-target-start-dashboard-refresh.js";
export {
  XAmzTargetStartEventDataStoreIngestion,
  xAmzTargetStartEventDataStoreIngestionSchema,
} from "./models/xamz-target-start-event-data-store-ingestion.js";
export { XAmzTargetStartImport, xAmzTargetStartImportSchema } from "./models/xamz-target-start-import.js";
export { XAmzTargetStartLogging, xAmzTargetStartLoggingSchema } from "./models/xamz-target-start-logging.js";
export { XAmzTargetStartQuery, xAmzTargetStartQuerySchema } from "./models/xamz-target-start-query.js";
export {
  XAmzTargetStopEventDataStoreIngestion,
  xAmzTargetStopEventDataStoreIngestionSchema,
} from "./models/xamz-target-stop-event-data-store-ingestion.js";
export { XAmzTargetStopImport, xAmzTargetStopImportSchema } from "./models/xamz-target-stop-import.js";
export { XAmzTargetStopLogging, xAmzTargetStopLoggingSchema } from "./models/xamz-target-stop-logging.js";
export {
  XAmzTargetUpdateChannel,
  xAmzTargetUpdateChannelSchema,
} from "./models/xamz-target-update-channel.js";
export {
  XAmzTargetUpdateDashboard,
  xAmzTargetUpdateDashboardSchema,
} from "./models/xamz-target-update-dashboard.js";
export {
  XAmzTargetUpdateEventDataStore,
  xAmzTargetUpdateEventDataStoreSchema,
} from "./models/xamz-target-update-event-data-store.js";
export { XAmzTargetUpdateTrail, xAmzTargetUpdateTrailSchema } from "./models/xamz-target-update-trail.js";

export {
  CoreError as AmazonCloudtrailError,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  PaginationError,
  ConfigurationError,
} from "./core/errors.js";
export { ApiError } from "./core/api-error.js";
export { SchemaError } from "./core/validation/schema-error.js";
export {
  defaultLoggingOptions,
  type LoggingOptions,
  type RequestLoggingOptions,
  type Logger,
  type LogDetails,
  type HttpRequestDetails,
  type RequestHeadersDetails,
  type RequestBodyDetails,
  type HttpResponseDetails,
  type ResponseHeadersDetails,
  type HttpRetryingDetails,
  type HttpFailedDetails,
  type LogLevel,
} from "./core/logging.js";
export type { ApiPromise, ApiResult } from "./core/api-promise.js";
export type { Pageable, PageableApiResult } from "./core/pagination/pageable.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { HookOptions, BeforeRequestHook, AfterResponseHook, HookContext } from "./core/hooks.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded, ValidationResult, JsonValue } from "./core/validation/schema.js";
