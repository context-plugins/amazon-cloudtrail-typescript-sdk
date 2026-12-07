import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Template = {
  ApiActivity: "API_ACTIVITY",
  ResourceAccess: "RESOURCE_ACCESS",
  UserActions: "USER_ACTIONS",
} as const;
export type Template = (typeof Template)[keyof typeof Template] | (string & {});

export const templateSchema: EnumSchema<Template> = s.enumOf<Template>(Template);
