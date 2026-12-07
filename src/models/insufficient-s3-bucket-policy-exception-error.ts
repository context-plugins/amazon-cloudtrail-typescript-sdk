import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InsufficientS3BucketPolicyExceptionError = {
  /** Brief description of the exception returned by the request. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const insufficientS3BucketPolicyExceptionErrorSchema: Schema<InsufficientS3BucketPolicyExceptionError> =
  s.object<InsufficientS3BucketPolicyExceptionError>(
    {
      message: s.optional(s.string()),
      _keysMap: {
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
