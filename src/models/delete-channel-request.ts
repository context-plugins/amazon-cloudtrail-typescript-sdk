import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteChannelRequest = {
  /** The ARN or the UUID value of the channel that you want to delete. */
  channel: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteChannelRequestSchema: Schema<DeleteChannelRequest> = s.object<DeleteChannelRequest>(
  {
    channel: s.string(),
    _keysMap: {
      channel: "Channel",
    },
  },
  { additionalProperties: s.json() },
);
