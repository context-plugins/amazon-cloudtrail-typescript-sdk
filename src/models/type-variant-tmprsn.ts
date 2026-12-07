import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of dashboard. */
export const TypeVariantTmprsn = {
  Managed: "MANAGED",
  Custom: "CUSTOM",
} as const;
export type TypeVariantTmprsn = (typeof TypeVariantTmprsn)[keyof typeof TypeVariantTmprsn] | (string & {});

export const typeVariantTmprsnSchema: EnumSchema<TypeVariantTmprsn> =
  s.enumOf<TypeVariantTmprsn>(TypeVariantTmprsn);
