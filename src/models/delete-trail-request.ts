import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteTrailRequest = {
  /**
   * Specifies the name or the CloudTrail ARN of the trail to be deleted. The following is the
   * format of a trail ARN. arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail
   */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteTrailRequestSchema: Schema<DeleteTrailRequest> = s.object<DeleteTrailRequest>(
  {
    name: s.string(),
    _keysMap: {
      name: "Name",
    },
  },
  { additionalProperties: s.json() },
);
