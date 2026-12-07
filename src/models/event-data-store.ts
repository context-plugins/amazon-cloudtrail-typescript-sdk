import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { advancedEventSelectorSchema, type AdvancedEventSelector } from "./advanced-event-selector.js";
import { statusVariantRnmrbtSchema, type StatusVariantRnmrbt } from "./status-variant-rnmrbt.js";

export type EventDataStore = {
  /** The ARN of the event data store. */
  eventDataStoreArn?: string;
  /** The name of the event data store. */
  name?: string;
  /** Indicates whether the event data store is protected from termination. */
  terminationProtectionEnabled?: boolean;
  /** The status of an event data store. */
  status?: StatusVariantRnmrbt;
  /** The advanced event selectors that were used to select events for the data store. */
  advancedEventSelectors?: AdvancedEventSelector[];
  /**
   * Indicates whether the event data store includes events from all Regions, or only from the
   * Region in which it was created.
   */
  multiRegionEnabled?: boolean;
  /** Indicates that an event data store is collecting logged events for an organization. */
  organizationEnabled?: boolean;
  /** The retention period, in days. */
  retentionPeriod?: number;
  /** The timestamp of the event data store's creation. */
  createdTimestamp?: Date;
  /**
   * The timestamp showing when an event data store was updated, if applicable. UpdatedTimestamp is
   * always either the same or newer than the time shown in CreatedTimestamp.
   */
  updatedTimestamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventDataStoreSchema: Schema<EventDataStore> = s.object<EventDataStore>(
  {
    eventDataStoreArn: s.optional(s.string()),
    name: s.optional(s.string()),
    terminationProtectionEnabled: s.optional(s.boolean()),
    status: s.optional(s.lazy(() => statusVariantRnmrbtSchema)),
    advancedEventSelectors: s.optional(s.array(s.lazy(() => advancedEventSelectorSchema))),
    multiRegionEnabled: s.optional(s.boolean()),
    organizationEnabled: s.optional(s.boolean()),
    retentionPeriod: s.optional(s.int()),
    createdTimestamp: s.optional(s.dateTime()),
    updatedTimestamp: s.optional(s.dateTime()),
    _keysMap: {
      eventDataStoreArn: "EventDataStoreArn",
      name: "Name",
      terminationProtectionEnabled: "TerminationProtectionEnabled",
      status: "Status",
      advancedEventSelectors: "AdvancedEventSelectors",
      multiRegionEnabled: "MultiRegionEnabled",
      organizationEnabled: "OrganizationEnabled",
      retentionPeriod: "RetentionPeriod",
      createdTimestamp: "CreatedTimestamp",
      updatedTimestamp: "UpdatedTimestamp",
    },
  },
  { additionalProperties: s.json() },
);
