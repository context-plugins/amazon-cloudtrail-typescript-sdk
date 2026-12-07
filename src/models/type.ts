import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of destination for events arriving from a channel. For channels used for a CloudTrail
 * Lake integration, the value is EVENT_DATA_STORE. For service-linked channels, the value is
 * AWS_SERVICE.
 */
export const Type = {
  EventDataStore: "EVENT_DATA_STORE",
  AwsService: "AWS_SERVICE",
} as const;
export type Type = (typeof Type)[keyof typeof Type] | (string & {});

export const typeSchema: EnumSchema<Type> = s.enumOf<Type>(Type);
