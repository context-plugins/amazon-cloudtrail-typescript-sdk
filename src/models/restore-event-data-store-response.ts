import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { advancedEventSelectorSchema, type AdvancedEventSelector } from "./advanced-event-selector.js";
import {
  billingModeVariantFrcsmbSchema,
  type BillingModeVariantFrcsmb,
} from "./billing-mode-variant-frcsmb.js";
import {
  statusRestoreEventDataStoreResponseSchema,
  type StatusRestoreEventDataStoreResponse,
} from "./status-restore-event-data-store-response.js";

export type RestoreEventDataStoreResponse = {
  /** The event data store ARN. */
  eventDataStoreArn?: string;
  /** The name of the event data store. */
  name?: string;
  /** The status of the event data store. */
  status?: StatusRestoreEventDataStoreResponse;
  /** The advanced event selectors that were used to select events. */
  advancedEventSelectors?: AdvancedEventSelector[];
  /**
   * Indicates whether the event data store is collecting events from all Regions, or only from the
   * Region in which the event data store was created.
   */
  multiRegionEnabled?: boolean;
  /**
   * Indicates whether an event data store is collecting logged events for an organization in
   * Organizations.
   */
  organizationEnabled?: boolean;
  /** The retention period, in days. */
  retentionPeriod?: number;
  /**
   * Indicates that termination protection is enabled and the event data store cannot be
   * automatically deleted.
   */
  terminationProtectionEnabled?: boolean;
  /** The timestamp of an event data store's creation. */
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

export const restoreEventDataStoreResponseSchema: Schema<RestoreEventDataStoreResponse> =
  s.object<RestoreEventDataStoreResponse>(
    {
      eventDataStoreArn: s.optional(s.string()),
      name: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusRestoreEventDataStoreResponseSchema)),
      advancedEventSelectors: s.optional(s.array(s.lazy(() => advancedEventSelectorSchema))),
      multiRegionEnabled: s.optional(s.boolean()),
      organizationEnabled: s.optional(s.boolean()),
      retentionPeriod: s.optional(s.int()),
      terminationProtectionEnabled: s.optional(s.boolean()),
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
        createdTimestamp: "CreatedTimestamp",
        updatedTimestamp: "UpdatedTimestamp",
        kmsKeyId: "KmsKeyId",
        billingMode: "BillingMode",
      },
    },
    { additionalProperties: s.json() },
  );
