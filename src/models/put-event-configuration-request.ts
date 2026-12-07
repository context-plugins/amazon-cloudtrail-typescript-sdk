import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  aggregationConfigurationSchema,
  type AggregationConfiguration,
} from "./aggregation-configuration.js";
import { contextKeySelectorSchema, type ContextKeySelector } from "./context-key-selector.js";
import {
  maxEventSizePutEventConfigurationRequestSchema,
  type MaxEventSizePutEventConfigurationRequest,
} from "./max-event-size-put-event-configuration-request.js";

export type PutEventConfigurationRequest = {
  /** The name of the trail for which you want to update event configuration settings. */
  trailName?: string;
  /**
   * The Amazon Resource Name (ARN) or ID suffix of the ARN of the event data store for which event
   * configuration settings are updated.
   */
  eventDataStore?: string;
  /**
   * The maximum allowed size for events to be stored in the specified event data store. If you are
   * using context key selectors, MaxEventSize must be set to Large.
   */
  maxEventSize?: MaxEventSizePutEventConfigurationRequest;
  /** A list of context key selectors that will be included to provide enriched event data. */
  contextKeySelectors?: ContextKeySelector[];
  /** The list of aggregation configurations that you want to configure for the trail. */
  aggregationConfigurations?: AggregationConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putEventConfigurationRequestSchema: Schema<PutEventConfigurationRequest> =
  s.object<PutEventConfigurationRequest>(
    {
      trailName: s.optional(s.string()),
      eventDataStore: s.optional(s.string()),
      maxEventSize: s.optional(s.lazy(() => maxEventSizePutEventConfigurationRequestSchema)),
      contextKeySelectors: s.optional(s.array(s.lazy(() => contextKeySelectorSchema))),
      aggregationConfigurations: s.optional(s.array(s.lazy(() => aggregationConfigurationSchema))),
      _keysMap: {
        trailName: "TrailName",
        eventDataStore: "EventDataStore",
        maxEventSize: "MaxEventSize",
        contextKeySelectors: "ContextKeySelectors",
        aggregationConfigurations: "AggregationConfigurations",
      },
    },
    { additionalProperties: s.json() },
  );
