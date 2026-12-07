import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const EventCategoryAwsCloudTrailOperationsApi = {
  Management: "Management",
  Data: "Data",
} as const;
export type EventCategoryAwsCloudTrailOperationsApi =
  | (typeof EventCategoryAwsCloudTrailOperationsApi)[keyof typeof EventCategoryAwsCloudTrailOperationsApi]
  | (string & {});

export const eventCategoryAwsCloudTrailOperationsApiSchema: EnumSchema<EventCategoryAwsCloudTrailOperationsApi> =
  s.enumOf<EventCategoryAwsCloudTrailOperationsApi>(EventCategoryAwsCloudTrailOperationsApi);
