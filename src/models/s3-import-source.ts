import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3ImportSource = {
  /** The URI for the source S3 bucket. */
  s3LocationUri: string;
  /** The Region associated with the source S3 bucket. */
  s3BucketRegion: string;
  /** The IAM ARN role used to access the source S3 bucket. */
  s3BucketAccessRoleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3ImportSourceSchema: Schema<S3ImportSource> = s.object<S3ImportSource>(
  {
    s3LocationUri: s.string(),
    s3BucketRegion: s.string(),
    s3BucketAccessRoleArn: s.string(),
    _keysMap: {
      s3LocationUri: "S3LocationUri",
      s3BucketRegion: "S3BucketRegion",
      s3BucketAccessRoleArn: "S3BucketAccessRoleArn",
    },
  },
  { additionalProperties: s.json() },
);
