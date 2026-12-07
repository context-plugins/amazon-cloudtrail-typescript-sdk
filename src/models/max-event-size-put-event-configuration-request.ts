import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The maximum allowed size for events to be stored in the specified event data store. If you are
 * using context key selectors, MaxEventSize must be set to Large.
 */
export const MaxEventSizePutEventConfigurationRequest = {
  Standard: "Standard",
  Large: "Large",
} as const;
export type MaxEventSizePutEventConfigurationRequest =
  | (typeof MaxEventSizePutEventConfigurationRequest)[keyof typeof MaxEventSizePutEventConfigurationRequest]
  | (string & {});

export const maxEventSizePutEventConfigurationRequestSchema: EnumSchema<MaxEventSizePutEventConfigurationRequest> =
  s.enumOf<MaxEventSizePutEventConfigurationRequest>(MaxEventSizePutEventConfigurationRequest);
