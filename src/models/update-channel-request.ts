import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { destinationSchema, type Destination } from "./destination.js";

export type UpdateChannelRequest = {
  /** The ARN or ID (the ARN suffix) of the channel that you want to update. */
  channel: string;
  /** The ARNs of event data stores that you want to log events arriving through the channel. */
  destinations?: Destination[];
  /** Changes the name of the channel. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateChannelRequestSchema: Schema<UpdateChannelRequest> = s.object<UpdateChannelRequest>(
  {
    channel: s.string(),
    destinations: s.optional(s.array(s.lazy(() => destinationSchema))),
    name: s.optional(s.string()),
    _keysMap: {
      channel: "Channel",
      destinations: "Destinations",
      name: "Name",
    },
  },
  { additionalProperties: s.json() },
);
