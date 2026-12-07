import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { advancedEventSelectorSchema, type AdvancedEventSelector } from "./advanced-event-selector.js";

export type SourceConfig = {
  /** Specifies whether the channel applies to a single Region or to all Regions. */
  applyToAllRegions?: boolean;
  /** The advanced event selectors that are configured for the channel. */
  advancedEventSelectors?: AdvancedEventSelector[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceConfigSchema: Schema<SourceConfig> = s.object<SourceConfig>(
  {
    applyToAllRegions: s.optional(s.boolean()),
    advancedEventSelectors: s.optional(s.array(s.lazy(() => advancedEventSelectorSchema))),
    _keysMap: {
      applyToAllRegions: "ApplyToAllRegions",
      advancedEventSelectors: "AdvancedEventSelectors",
    },
  },
  { additionalProperties: s.json() },
);
