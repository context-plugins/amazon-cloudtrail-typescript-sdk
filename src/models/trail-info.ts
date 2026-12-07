import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TrailInfo = {
  /** The ARN of a trail. */
  trailArn?: string;
  /** The name of a trail. */
  name?: string;
  /** The Amazon Web Services Region in which a trail was created. */
  homeRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trailInfoSchema: Schema<TrailInfo> = s.object<TrailInfo>(
  {
    trailArn: s.optional(s.string()),
    name: s.optional(s.string()),
    homeRegion: s.optional(s.string()),
    _keysMap: {
      trailArn: "TrailARN",
      name: "Name",
      homeRegion: "HomeRegion",
    },
  },
  { additionalProperties: s.json() },
);
