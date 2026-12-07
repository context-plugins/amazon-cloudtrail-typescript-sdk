import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { advancedEventSelectorSchema, type AdvancedEventSelector } from "./advanced-event-selector.js";
import { billingModeSchema, type BillingMode } from "./billing-mode.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateEventDataStoreRequest = {
  /** The name of the event data store. */
  name: string;
  /**
   * The advanced event selectors to use to select the events for the data store. You can configure
   * up to five advanced event selectors for each event data store. For more information about how
   * to use advanced event selectors to log CloudTrail events, see Log events by using advanced
   * event selectors in the CloudTrail User Guide. For more information about how to use advanced
   * event selectors to include Config configuration items in your event data store, see Create an
   * event data store for Config configuration items in the CloudTrail User Guide. For more
   * information about how to use advanced event se
   */
  advancedEventSelectors?: AdvancedEventSelector[];
  /**
   * Specifies whether the event data store includes events from all Regions, or only from the
   * Region in which the event data store is created.
   */
  multiRegionEnabled?: boolean;
  /**
   * Specifies whether an event data store collects events logged for an organization in
   * Organizations.
   */
  organizationEnabled?: boolean;
  /**
   * The retention period of the event data store, in days. If BillingMode is set to
   * EXTENDABLE_RETENTION_PRICING, you can set a retention period of up to 3653 days, the equivalent
   * of 10 years. If BillingMode is set to FIXED_RETENTION_PRICING, you can set a retention period
   * of up to 2557 days, the equivalent of seven years. CloudTrail Lake determines whether to retain
   * an event by checking if the eventTime of the event is within the specified retention period.
   * For example, if you set a retention period of 90 days, CloudTrail will remove events when the
   * eventTime is older than 90 days. If you plan to
   */
  retentionPeriod?: number;
  /**
   * Specifies whether termination protection is enabled for the event data store. If termination
   * protection is enabled, you cannot delete the event data store until termination protection is
   * disabled.
   */
  terminationProtectionEnabled?: boolean;
  tagsList?: Tag[];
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
   * Specifies whether the event data store should start ingesting live events. The default is true.
   */
  startIngestion?: boolean;
  /**
   * The billing mode for the event data store determines the cost for ingesting events and the
   * default and maximum retention period for the event data store. The following are the possible
   * values: EXTENDABLE_RETENTION_PRICING - This billing mode is generally recommended if you want a
   * flexible retention period of up to 3653 days (about 10 years). The default retention period for
   * this billing mode is 366 days. FIXED_RETENTION_PRICING - This billing mode is recommended if
   * you expect to ingest more than 25 TB of event data per month and need a retention period of up
   * to 2557 days (about 7 years). The d
   */
  billingMode?: BillingMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createEventDataStoreRequestSchema: Schema<CreateEventDataStoreRequest> =
  s.object<CreateEventDataStoreRequest>(
    {
      name: s.string(),
      advancedEventSelectors: s.optional(s.array(s.lazy(() => advancedEventSelectorSchema))),
      multiRegionEnabled: s.optional(s.boolean()),
      organizationEnabled: s.optional(s.boolean()),
      retentionPeriod: s.optional(s.int()),
      terminationProtectionEnabled: s.optional(s.boolean()),
      tagsList: s.optional(s.array(s.lazy(() => tagSchema))),
      kmsKeyId: s.optional(s.string()),
      startIngestion: s.optional(s.boolean()),
      billingMode: s.optional(s.lazy(() => billingModeSchema)),
      _keysMap: {
        name: "Name",
        advancedEventSelectors: "AdvancedEventSelectors",
        multiRegionEnabled: "MultiRegionEnabled",
        organizationEnabled: "OrganizationEnabled",
        retentionPeriod: "RetentionPeriod",
        terminationProtectionEnabled: "TerminationProtectionEnabled",
        tagsList: "TagsList",
        kmsKeyId: "KmsKeyId",
        startIngestion: "StartIngestion",
        billingMode: "BillingMode",
      },
    },
    { additionalProperties: s.json() },
  );
