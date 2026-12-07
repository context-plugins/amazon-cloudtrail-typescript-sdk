import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateTrailResponse = {
  /** Specifies the name of the trail. */
  name?: string;
  /** Specifies the name of the Amazon S3 bucket designated for publishing log files. */
  s3BucketName?: string;
  /**
   * Specifies the Amazon S3 key prefix that comes after the name of the bucket you have designated
   * for log file delivery. For more information, see Finding Your IAM Log Files.
   */
  s3KeyPrefix?: string;
  /** This field is no longer in use. Use SnsTopicARN. */
  snsTopicName?: string;
  /**
   * Specifies the ARN of the Amazon SNS topic that CloudTrail uses to send notifications when log
   * files are delivered. The following is the format of a topic ARN.
   * arn:aws:sns:us-east-2:123456789012:MyTopic
   */
  snsTopicArn?: string;
  /**
   * Specifies whether the trail is publishing events from global services such as IAM to the log
   * files. Setting this value to true only delivers global service events to the trail if the trail
   * is multi-Region or if the trail's home Region is the partition leader Region (for example,
   * us-east-1).
   */
  includeGlobalServiceEvents?: boolean;
  /** Specifies whether the trail exists in one Region or in all Regions. */
  isMultiRegionTrail?: boolean;
  /**
   * Specifies the ARN of the trail that was updated. The following is the format of a trail ARN.
   * arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail
   */
  trailArn?: string;
  /** Specifies whether log file integrity validation is enabled. */
  logFileValidationEnabled?: boolean;
  /**
   * Specifies the Amazon Resource Name (ARN) of the log group to which CloudTrail logs are
   * delivered.
   */
  cloudWatchLogsLogGroupArn?: string;
  /**
   * Specifies the role for the CloudWatch Logs endpoint to assume to write to a user's log group.
   */
  cloudWatchLogsRoleArn?: string;
  /**
   * Specifies the KMS key ID that encrypts the logs and digest files delivered by CloudTrail. The
   * value is a fully specified ARN to a KMS key in the following format.
   * arn:aws:kms:us-east-2:123456789012:key/12345678-1234-1234-1234-123456789012
   */
  kmsKeyId?: string;
  /** Specifies whether the trail is an organization trail. */
  isOrganizationTrail?: boolean;
  /** Specifies whether recursive logging is enabled for the trail. */
  recursiveLogging?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateTrailResponseSchema: Schema<UpdateTrailResponse> = s.object<UpdateTrailResponse>(
  {
    name: s.optional(s.string()),
    s3BucketName: s.optional(s.string()),
    s3KeyPrefix: s.optional(s.string()),
    snsTopicName: s.optional(s.string()),
    snsTopicArn: s.optional(s.string()),
    includeGlobalServiceEvents: s.optional(s.boolean()),
    isMultiRegionTrail: s.optional(s.boolean()),
    trailArn: s.optional(s.string()),
    logFileValidationEnabled: s.optional(s.boolean()),
    cloudWatchLogsLogGroupArn: s.optional(s.string()),
    cloudWatchLogsRoleArn: s.optional(s.string()),
    kmsKeyId: s.optional(s.string()),
    isOrganizationTrail: s.optional(s.boolean()),
    recursiveLogging: s.optional(s.boolean()),
    _keysMap: {
      name: "Name",
      s3BucketName: "S3BucketName",
      s3KeyPrefix: "S3KeyPrefix",
      snsTopicName: "SnsTopicName",
      snsTopicArn: "SnsTopicARN",
      includeGlobalServiceEvents: "IncludeGlobalServiceEvents",
      isMultiRegionTrail: "IsMultiRegionTrail",
      trailArn: "TrailARN",
      logFileValidationEnabled: "LogFileValidationEnabled",
      cloudWatchLogsLogGroupArn: "CloudWatchLogsLogGroupArn",
      cloudWatchLogsRoleArn: "CloudWatchLogsRoleArn",
      kmsKeyId: "KmsKeyId",
      isOrganizationTrail: "IsOrganizationTrail",
      recursiveLogging: "RecursiveLogging",
    },
  },
  { additionalProperties: s.json() },
);
