import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { advancedEventSelectorSchema, type AdvancedEventSelector } from "./advanced-event-selector.js";
import {
  billingModeUpdateEventDataStoreRequestSchema,
  type BillingModeUpdateEventDataStoreRequest,
} from "./billing-mode-update-event-data-store-request.js";

export type UpdateEventDataStoreRequest = {
  /** The ARN (or the ID suffix of the ARN) of the event data store that you want to update. */
  eventDataStore: string;
  /** The event data store name. */
  name?: string;
  /**
   * The advanced event selectors used to select events for the event data store. You can configure
   * up to five advanced event selectors for each event data store.
   */
  advancedEventSelectors?: AdvancedEventSelector[];
  /**
   * Specifies whether an event data store collects events from all Regions, or only from the Region
   * in which it was created.
   */
  multiRegionEnabled?: boolean;
  /**
   * Specifies whether an event data store collects events logged for an organization in
   * Organizations. Only the management account for the organization can convert an organization
   * event data store to a non-organization event data store, or convert a non-organization event
   * data store to an organization event data store.
   */
  organizationEnabled?: boolean;
  /**
   * The retention period of the event data store, in days. If BillingMode is set to
   * EXTENDABLE_RETENTION_PRICING, you can set a retention period of up to 3653 days, the equivalent
   * of 10 years. If BillingMode is set to FIXED_RETENTION_PRICING, you can set a retention period
   * of up to 2557 days, the equivalent of seven years. CloudTrail Lake determines whether to retain
   * an event by checking if the eventTime of the event is within the specified retention period.
   * For example, if you set a retention period of 90 days, CloudTrail will remove events when the
   * eventTime is older than 90 days. If you decreas
   */
  retentionPeriod?: number;
  /**
   * Indicates that termination protection is enabled and the event data store cannot be
   * automatically deleted.
   */
  terminationProtectionEnabled?: boolean;
  /**
   * Specifies the KMS key ID to use to encrypt the events delivered by CloudTrail. The value can be
   * an alias name prefixed by alias/, a fully specified ARN to an alias, a fully specified ARN to a
   * key, or a globally unique identifier. Disabling or deleting the KMS key, or removing CloudTrail
   * permissions on the key, prevents CloudTrail from logging events to the event data store, and
   * prevents users from querying the data in the event data store that was encrypted with the key.
   * After you associate an event data store with a KMS key, the KMS key cannot be removed or
   * changed. Before you disable or dele
   */
  kmsKeyId?: string;
  /**
   * You can't change the billing mode from EXTENDABLE_RETENTION_PRICING to FIXED_RETENTION_PRICING.
   * If BillingMode is set to EXTENDABLE_RETENTION_PRICING and you want to use
   * FIXED_RETENTION_PRICING instead, you'll need to stop ingestion on the event data store and
   * create a new event data store that uses FIXED_RETENTION_PRICING. The billing mode for the event
   * data store determines the cost for ingesting events and the default and maximum retention
   * period for the event data store. The following are the possible values:
   * EXTENDABLE_RETENTION_PRICING - This billing mode is generally recommended if you
   */
  billingMode?: BillingModeUpdateEventDataStoreRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateEventDataStoreRequestSchema: Schema<UpdateEventDataStoreRequest> =
  s.object<UpdateEventDataStoreRequest>(
    {
      eventDataStore: s.string(),
      name: s.optional(s.string()),
      advancedEventSelectors: s.optional(s.array(s.lazy(() => advancedEventSelectorSchema))),
      multiRegionEnabled: s.optional(s.boolean()),
      organizationEnabled: s.optional(s.boolean()),
      retentionPeriod: s.optional(s.int()),
      terminationProtectionEnabled: s.optional(s.boolean()),
      kmsKeyId: s.optional(s.string()),
      billingMode: s.optional(s.lazy(() => billingModeUpdateEventDataStoreRequestSchema)),
      _keysMap: {
        eventDataStore: "EventDataStore",
        name: "Name",
        advancedEventSelectors: "AdvancedEventSelectors",
        multiRegionEnabled: "MultiRegionEnabled",
        organizationEnabled: "OrganizationEnabled",
        retentionPeriod: "RetentionPeriod",
        terminationProtectionEnabled: "TerminationProtectionEnabled",
        kmsKeyId: "KmsKeyId",
        billingMode: "BillingMode",
      },
    },
    { additionalProperties: s.json() },
  );
