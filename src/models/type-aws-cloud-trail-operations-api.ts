import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the type of the event record field in ContextKeySelector. Valid values include
 * RequestContext, TagContext.
 */
export const TypeAwsCloudTrailOperationsApi = {
  TagContext: "TagContext",
  RequestContext: "RequestContext",
} as const;
export type TypeAwsCloudTrailOperationsApi =
  | (typeof TypeAwsCloudTrailOperationsApi)[keyof typeof TypeAwsCloudTrailOperationsApi]
  | (string & {});

export const typeAwsCloudTrailOperationsApiSchema: EnumSchema<TypeAwsCloudTrailOperationsApi> =
  s.enumOf<TypeAwsCloudTrailOperationsApi>(TypeAwsCloudTrailOperationsApi);
