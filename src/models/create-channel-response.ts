import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { destinationSchema, type Destination } from "./destination.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateChannelResponse = {
  /** The Amazon Resource Name (ARN) of the new channel. */
  channelArn?: string;
  /** The name of the new channel. */
  name?: string;
  /** The partner or external event source name. */
  source?: string;
  /** The event data stores that log the events arriving through the channel. */
  destinations?: Destination[];
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createChannelResponseSchema: Schema<CreateChannelResponse> = s.object<CreateChannelResponse>(
  {
    channelArn: s.optional(s.string()),
    name: s.optional(s.string()),
    source: s.optional(s.string()),
    destinations: s.optional(s.array(s.lazy(() => destinationSchema))),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      channelArn: "ChannelArn",
      name: "Name",
      source: "Source",
      destinations: "Destinations",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
