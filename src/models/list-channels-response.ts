import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { channelSchema, type Channel } from "./channel.js";

export type ListChannelsResponse = {
  /** The list of channels in the account. */
  channels?: Channel[];
  /** The token to use to get the next page of results after a previous API call. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listChannelsResponseSchema: Schema<ListChannelsResponse> = s.object<ListChannelsResponse>(
  {
    channels: s.optional(s.array(s.lazy(() => channelSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      channels: "Channels",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
