import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { trailSchema, type Trail } from "./trail.js";

export type GetTrailResponse = {
  trail?: Trail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTrailResponseSchema: Schema<GetTrailResponse> = s.object<GetTrailResponse>(
  {
    trail: s.optional(s.lazy(() => trailSchema)),
    _keysMap: {
      trail: "Trail",
    },
  },
  { additionalProperties: s.json() },
);
