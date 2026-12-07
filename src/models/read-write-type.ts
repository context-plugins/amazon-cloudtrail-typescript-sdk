import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify if you want your trail to log read-only events, write-only events, or all. For example,
 * the EC2 GetConsoleOutput is a read-only API operation and RunInstances is a write-only API
 * operation. By default, the value is All.
 */
export const ReadWriteType = {
  ReadOnly: "ReadOnly",
  WriteOnly: "WriteOnly",
  All: "All",
} as const;
export type ReadWriteType = (typeof ReadWriteType)[keyof typeof ReadWriteType] | (string & {});

export const readWriteTypeSchema: EnumSchema<ReadWriteType> = s.enumOf<ReadWriteType>(ReadWriteType);
