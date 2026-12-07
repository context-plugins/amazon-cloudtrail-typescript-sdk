import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetTrailRequest = {
  /**
   * The name or the Amazon Resource Name (ARN) of the trail for which you want to retrieve settings
   * information.
   */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTrailRequestSchema: Schema<GetTrailRequest> = s.object<GetTrailRequest>(
  {
    name: s.string(),
    _keysMap: {
      name: "Name",
    },
  },
  { additionalProperties: s.json() },
);
