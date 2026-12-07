import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { advancedEventSelectorSchema, type AdvancedEventSelector } from "./advanced-event-selector.js";
import {
  billingModeVariantFrcsmbSchema,
  type BillingModeVariantFrcsmb,
} from "./billing-mode-variant-frcsmb.js";
import {
  statusAwsCloudTrailEventDataStoresApiSchema,
  type StatusAwsCloudTrailEventDataStoresApi,
} from "./status-aws-cloud-trail-event-data-stores-api.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateEventDataStoreResponse = {
  /** The ARN of the event data store. */
  eventDataStoreArn?: string;
  /** The name of the event data store. */
  name?: string;
  /** The status of event data store creation. */
  status?: StatusAwsCloudTrailEventDataStoresApi;
  /** The advanced event selectors that were used to select the events for the data store. */
  advancedEventSelectors?: AdvancedEventSelector[];
  /**
   * Indicates whether the event data store collects events from all Regions, or only from the
   * Region in which it was created.
   */
  multiRegionEnabled?: boolean;
  /**
   * Indicates whether an event data store is collecting logged events for an organization in
   * Organizations.
   */
  organizationEnabled?: boolean;
  /** The retention period of an event data store, in days. */
  retentionPeriod?: number;
  /** Indicates whether termination protection is enabled for the event data store. */
  terminationProtectionEnabled?: boolean;
  tagsList?: Tag[];
  /** The timestamp that shows when the event data store was created. */
  createdTimestamp?: Date;
  /**
   * The timestamp that shows when an event data store was updated, if applicable. UpdatedTimestamp
   * is always either the same or newer than the time shown in CreatedTimestamp.
   */
  updatedTimestamp?: Date;
  /**
   * Specifies the KMS key ID that encrypts the events delivered by CloudTrail. The value is a fully
   * specified ARN to a KMS key in the following format.
   * arn:aws:kms:us-east-2:123456789012:key/12345678-1234-1234-1234-123456789012
   */
  kmsKeyId?: string;
  /** The billing mode for the event data store. */
  billingMode?: BillingModeVariantFrcsmb;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createEventDataStoreResponseSchema: Schema<CreateEventDataStoreResponse> =
  s.object<CreateEventDataStoreResponse>(
    {
      eventDataStoreArn: s.optional(s.string()),
      name: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusAwsCloudTrailEventDataStoresApiSchema)),
      advancedEventSelectors: s.optional(s.array(s.lazy(() => advancedEventSelectorSchema))),
      multiRegionEnabled: s.optional(s.boolean()),
      organizationEnabled: s.optional(s.boolean()),
      retentionPeriod: s.optional(s.int()),
      terminationProtectionEnabled: s.optional(s.boolean()),
      tagsList: s.optional(s.array(s.lazy(() => tagSchema))),
      createdTimestamp: s.optional(s.dateTime()),
      updatedTimestamp: s.optional(s.dateTime()),
      kmsKeyId: s.optional(s.string()),
      billingMode: s.optional(s.lazy(() => billingModeVariantFrcsmbSchema)),
      _keysMap: {
        eventDataStoreArn: "EventDataStoreArn",
        name: "Name",
        status: "Status",
        advancedEventSelectors: "AdvancedEventSelectors",
        multiRegionEnabled: "MultiRegionEnabled",
        organizationEnabled: "OrganizationEnabled",
        retentionPeriod: "RetentionPeriod",
        terminationProtectionEnabled: "TerminationProtectionEnabled",
        tagsList: "TagsList",
        createdTimestamp: "CreatedTimestamp",
        updatedTimestamp: "UpdatedTimestamp",
        kmsKeyId: "KmsKeyId",
        billingMode: "BillingMode",
      },
    },
    { additionalProperties: s.json() },
  );
