import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetChannelRequest = {
  /** The ARN or UUID of a channel. */
  channel: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getChannelRequestSchema: Schema<GetChannelRequest> = s.object<GetChannelRequest>(
  {
    channel: s.string(),
    _keysMap: {
      channel: "Channel",
    },
  },
  { additionalProperties: s.json() },
);
