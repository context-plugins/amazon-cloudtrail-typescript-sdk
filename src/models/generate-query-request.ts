import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GenerateQueryRequest = {
  /**
   * The ARN (or ID suffix of the ARN) of the event data store that you want to query. You can only
   * specify one event data store.
   */
  eventDataStores: string[];
  /**
   * The prompt that you want to use to generate the query. The prompt must be in English. For
   * example prompts, see Example prompts in the CloudTrail user guide.
   */
  prompt: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const generateQueryRequestSchema: Schema<GenerateQueryRequest> = s.object<GenerateQueryRequest>(
  {
    eventDataStores: s.array(s.string()),
    prompt: s.string(),
    _keysMap: {
      eventDataStores: "EventDataStores",
      prompt: "Prompt",
    },
  },
  { additionalProperties: s.json() },
);
