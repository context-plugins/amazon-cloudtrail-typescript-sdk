import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Channel = {
  /** The Amazon Resource Name (ARN) of a channel. */
  channelArn?: string;
  /**
   * The name of the CloudTrail channel. For service-linked channels, the name is
   * aws-service-channel/service-name/custom-suffix where service-name represents the name of the
   * Amazon Web Services service that created the channel and custom-suffix represents the suffix
   * created by the Amazon Web Services service.
   */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const channelSchema: Schema<Channel> = s.object<Channel>(
  {
    channelArn: s.optional(s.string()),
    name: s.optional(s.string()),
    _keysMap: {
      channelArn: "ChannelArn",
      name: "Name",
    },
  },
  { additionalProperties: s.json() },
);
