import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { destinationSchema, type Destination } from "./destination.js";

export type UpdateChannelResponse = {
  /** The ARN of the channel that was updated. */
  channelArn?: string;
  /** The name of the channel that was updated. */
  name?: string;
  /** The event source of the channel that was updated. */
  source?: string;
  /** The event data stores that log events arriving through the channel. */
  destinations?: Destination[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateChannelResponseSchema: Schema<UpdateChannelResponse> = s.object<UpdateChannelResponse>(
  {
    channelArn: s.optional(s.string()),
    name: s.optional(s.string()),
    source: s.optional(s.string()),
    destinations: s.optional(s.array(s.lazy(() => destinationSchema))),
    _keysMap: {
      channelArn: "ChannelArn",
      name: "Name",
      source: "Source",
      destinations: "Destinations",
    },
  },
  { additionalProperties: s.json() },
);
