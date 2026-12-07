import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { advancedEventSelectorSchema, type AdvancedEventSelector } from "./advanced-event-selector.js";
import {
  billingModeVariantFrcsmbSchema,
  type BillingModeVariantFrcsmb,
} from "./billing-mode-variant-frcsmb.js";
import { federationStatusSchema, type FederationStatus } from "./federation-status.js";
import { partitionKeySchema, type PartitionKey } from "./partition-key.js";
import { statusVariantRnmrbtSchema, type StatusVariantRnmrbt } from "./status-variant-rnmrbt.js";

export type GetEventDataStoreResponse = {
  /** The event data store Amazon Resource Number (ARN). */
  eventDataStoreArn?: string;
  /** The name of the event data store. */
  name?: string;
  /** The status of an event data store. */
  status?: StatusVariantRnmrbt;
  /** The advanced event selectors used to select events for the data store. */
  advancedEventSelectors?: AdvancedEventSelector[];
  /**
   * Indicates whether the event data store includes events from all Regions, or only from the
   * Region in which it was created.
   */
  multiRegionEnabled?: boolean;
  /**
   * Indicates whether an event data store is collecting logged events for an organization in
   * Organizations.
   */
  organizationEnabled?: boolean;
  /** The retention period of the event data store, in days. */
  retentionPeriod?: number;
  /** Indicates that termination protection is enabled. */
  terminationProtectionEnabled?: boolean;
  /** The timestamp of the event data store's creation. */
  createdTimestamp?: Date;
  /**
   * Shows the time that an event data store was updated, if applicable. UpdatedTimestamp is always
   * either the same or newer than the time shown in CreatedTimestamp.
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
  /**
   * Indicates the Lake query federation status. The status is ENABLED if Lake query federation is
   * enabled, or DISABLED if Lake query federation is disabled. You cannot delete an event data
   * store if the FederationStatus is ENABLED.
   */
  federationStatus?: FederationStatus;
  /**
   * If Lake query federation is enabled, provides the ARN of the federation role used to access the
   * resources for the federated event data store.
   */
  federationRoleArn?: string;
  /**
   * The partition keys for the event data store. To improve query performance and efficiency,
   * CloudTrail Lake organizes event data into partitions based on values derived from partition
   * keys.
   */
  partitionKeys?: PartitionKey[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEventDataStoreResponseSchema: Schema<GetEventDataStoreResponse> =
  s.object<GetEventDataStoreResponse>(
    {
      eventDataStoreArn: s.optional(s.string()),
      name: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusVariantRnmrbtSchema)),
      advancedEventSelectors: s.optional(s.array(s.lazy(() => advancedEventSelectorSchema))),
      multiRegionEnabled: s.optional(s.boolean()),
      organizationEnabled: s.optional(s.boolean()),
      retentionPeriod: s.optional(s.int()),
      terminationProtectionEnabled: s.optional(s.boolean()),
      createdTimestamp: s.optional(s.dateTime()),
      updatedTimestamp: s.optional(s.dateTime()),
      kmsKeyId: s.optional(s.string()),
      billingMode: s.optional(s.lazy(() => billingModeVariantFrcsmbSchema)),
      federationStatus: s.optional(s.lazy(() => federationStatusSchema)),
      federationRoleArn: s.optional(s.string()),
      partitionKeys: s.optional(s.array(s.lazy(() => partitionKeySchema))),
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
        federationStatus: "FederationStatus",
        federationRoleArn: "FederationRoleArn",
        partitionKeys: "PartitionKeys",
      },
    },
    { additionalProperties: s.json() },
  );
