import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { templateSchema, type Template } from "./template.js";

export type AggregationConfiguration = {
  /** A list of aggregation templates that can be used to configure event aggregation. */
  templates: Template[];
  /** Specifies the event category for which aggregation should be performed. @default "Data" */
  eventCategory?: "Data";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aggregationConfigurationSchema: Schema<AggregationConfiguration> =
  s.object<AggregationConfiguration>(
    {
      templates: s.array(s.lazy(() => templateSchema)),
      eventCategory: s.defaulted(s.literal("Data"), "Data"),
      _keysMap: {
        templates: "Templates",
        eventCategory: "EventCategory",
      },
    },
    { additionalProperties: s.json() },
  );
