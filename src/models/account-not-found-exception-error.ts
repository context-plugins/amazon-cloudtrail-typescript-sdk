import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccountNotFoundExceptionError = {
  /** Brief description of the exception returned by the request. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountNotFoundExceptionErrorSchema: Schema<AccountNotFoundExceptionError> =
  s.object<AccountNotFoundExceptionError>(
    {
      message: s.optional(s.string()),
      _keysMap: {
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
