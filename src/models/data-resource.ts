import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataResource = {
  /**
   * The resource type in which you want to log data events. You can specify the following basic
   * event selector resource types: AWS::DynamoDB::Table AWS::Lambda::Function AWS::S3::Object
   * Additional resource types are available through advanced event selectors. For more information,
   * see AdvancedEventSelector.
   */
  type?: string;
  /**
   * An array of Amazon Resource Name (ARN) strings or partial ARN strings for the specified
   * resource type. To log data events for all objects in all S3 buckets in your Amazon Web Services
   * account, specify the prefix as arn:aws:s3. This also enables logging of data event activity
   * performed by any user or role in your Amazon Web Services account, even if that activity is
   * performed on a bucket that belongs to another Amazon Web Services account. To log data events
   * for all objects in an S3 bucket, specify the bucket and an empty object prefix such as
   * arn:aws:s3:::amzn-s3-demo-bucket1/. The trail logs
   */
  values?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataResourceSchema: Schema<DataResource> = s.object<DataResource>(
  {
    type: s.optional(s.string()),
    values: s.optional(s.array(s.string())),
    _keysMap: {
      type: "Type",
      values: "Values",
    },
  },
  { additionalProperties: s.json() },
);
