import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Type of data points to return. Valid values are NonZeroData and FillWithZeros. The default is
 * NonZeroData.
 */
export const DataType = {
  FillWithZeros: "FillWithZeros",
  NonZeroData: "NonZeroData",
} as const;
export type DataType = (typeof DataType)[keyof typeof DataType] | (string & {});

export const dataTypeSchema: EnumSchema<DataType> = s.enumOf<DataType>(DataType);
