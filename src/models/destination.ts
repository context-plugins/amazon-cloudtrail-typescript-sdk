import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeSchema, type Type } from "./type.js";

export type Destination = {
  /**
   * The type of destination for events arriving from a channel. For channels used for a CloudTrail
   * Lake integration, the value is EVENT_DATA_STORE. For service-linked channels, the value is
   * AWS_SERVICE.
   */
  type: Type;
  /**
   * For channels used for a CloudTrail Lake integration, the location is the ARN of an event data
   * store that receives events from a channel. For service-linked channels, the location is the
   * name of the Amazon Web Services service.
   */
  location: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const destinationSchema: Schema<Destination> = s.object<Destination>(
  {
    type: typeSchema,
    location: s.string(),
    _keysMap: {
      type: "Type",
      location: "Location",
    },
  },
  { additionalProperties: s.json() },
);
