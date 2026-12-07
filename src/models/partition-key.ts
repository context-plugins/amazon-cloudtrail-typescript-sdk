import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PartitionKey = {
  /** The name of the partition key. */
  name: string;
  /** The data type of the partition key. For example, bigint or string. */
  type: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const partitionKeySchema: Schema<PartitionKey> = s.object<PartitionKey>(
  {
    name: s.string(),
    type: s.string(),
    _keysMap: {
      name: "Name",
      type: "Type",
    },
  },
  { additionalProperties: s.json() },
);
