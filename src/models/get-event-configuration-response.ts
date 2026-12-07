import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  aggregationConfigurationSchema,
  type AggregationConfiguration,
} from "./aggregation-configuration.js";
import { contextKeySelectorSchema, type ContextKeySelector } from "./context-key-selector.js";
import { maxEventSizeSchema, type MaxEventSize } from "./max-event-size.js";

export type GetEventConfigurationResponse = {
  /**
   * The Amazon Resource Name (ARN) of the trail for which the event configuration settings are
   * returned.
   */
  trailArn?: string;
  /**
   * The Amazon Resource Name (ARN) or ID suffix of the ARN of the event data store for which the
   * event configuration settings are returned.
   */
  eventDataStoreArn?: string;
  /** The maximum allowed size for events stored in the specified event data store. */
  maxEventSize?: MaxEventSize;
  /** The list of context key selectors that are configured for the event data store. */
  contextKeySelectors?: ContextKeySelector[];
  /** The list of aggregation configurations that are configured for the trail. */
  aggregationConfigurations?: AggregationConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEventConfigurationResponseSchema: Schema<GetEventConfigurationResponse> =
  s.object<GetEventConfigurationResponse>(
    {
      trailArn: s.optional(s.string()),
      eventDataStoreArn: s.optional(s.string()),
      maxEventSize: s.optional(s.lazy(() => maxEventSizeSchema)),
      contextKeySelectors: s.optional(s.array(s.lazy(() => contextKeySelectorSchema))),
      aggregationConfigurations: s.optional(s.array(s.lazy(() => aggregationConfigurationSchema))),
      _keysMap: {
        trailArn: "TrailARN",
        eventDataStoreArn: "EventDataStoreArn",
        maxEventSize: "MaxEventSize",
        contextKeySelectors: "ContextKeySelectors",
        aggregationConfigurations: "AggregationConfigurations",
      },
    },
    { additionalProperties: s.json() },
  );
