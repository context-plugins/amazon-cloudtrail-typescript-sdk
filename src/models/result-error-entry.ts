import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResultErrorEntry = {
  /** The original event ID from the source event that could not be ingested by CloudTrail. */
  id: string;
  /**
   * The error code for events that could not be ingested by CloudTrail. Possible error codes
   * include: FieldTooLong, FieldNotFound, InvalidChecksum, InvalidData, InvalidRecipient,
   * InvalidEventSource, AccountNotSubscribed, Throttling, and InternalFailure.
   */
  errorCode: string;
  /** The message that describes the error for events that could not be ingested by CloudTrail. */
  errorMessage: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resultErrorEntrySchema: Schema<ResultErrorEntry> = s.object<ResultErrorEntry>(
  {
    id: s.string(),
    errorCode: s.string(),
    errorMessage: s.string(),
  },
  { additionalProperties: s.json() },
);
