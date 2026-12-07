import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The maximum allowed size for events stored in the specified event data store. */
export const MaxEventSize = {
  Standard: "Standard",
  Large: "Large",
} as const;
export type MaxEventSize = (typeof MaxEventSize)[keyof typeof MaxEventSize] | (string & {});

export const maxEventSizeSchema: EnumSchema<MaxEventSize> = s.enumOf<MaxEventSize>(MaxEventSize);
