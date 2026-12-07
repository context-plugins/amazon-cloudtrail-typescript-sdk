import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { destinationSchema, type Destination } from "./destination.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateChannelRequest = {
  /** The name of the channel. */
  name: string;
  /**
   * The name of the partner or external event source. You cannot change this name after you create
   * the channel. A maximum of one channel is allowed per source. A source can be either Custom for
   * all valid non-Amazon Web Services events, or the name of a partner event source. For
   * information about the source names for available partners, see Additional information about
   * integration partners in the CloudTrail User Guide.
   */
  source: string;
  /** One or more event data stores to which events arriving through a channel will be logged. */
  destinations: Destination[];
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createChannelRequestSchema: Schema<CreateChannelRequest> = s.object<CreateChannelRequest>(
  {
    name: s.string(),
    source: s.string(),
    destinations: s.array(s.lazy(() => destinationSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      name: "Name",
      source: "Source",
      destinations: "Destinations",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
