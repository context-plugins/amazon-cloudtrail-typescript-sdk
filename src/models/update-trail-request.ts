import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateTrailRequest = {
  /**
   * Specifies the name of the trail or trail ARN. If Name is a trail name, the string must meet the
   * following requirements: Contain only ASCII letters (a-z, A-Z), numbers (0-9), periods (.),
   * underscores (_), or dashes (-) Start with a letter or number, and end with a letter or number
   * Be between 3 and 128 characters Have no adjacent periods, underscores or dashes. Names like
   * my-_namespace and my--namespace are not valid. Not be in IP address format (for example,
   * 192.168.5.4) If Name is a trail ARN, it must be in the following format.
   * arn:aws:cloudtrail:us-east-2:123456789012:trail/MyTrail
   */
  name: string;
  /**
   * Specifies the name of the Amazon S3 bucket designated for publishing log files. See Amazon S3
   * Bucket naming rules.
   */
  s3BucketName?: string;
  /**
   * Specifies the Amazon S3 key prefix that comes after the name of the bucket you have designated
   * for log file delivery. For more information, see Finding Your CloudTrail Log Files. The maximum
   * length is 200 characters.
   */
  s3KeyPrefix?: string;
  /**
   * Specifies the name or ARN of the Amazon SNS topic defined for notification of log file
   * delivery. The maximum length is 256 characters.
   */
  snsTopicName?: string;
  /**
   * Specifies whether the trail is publishing events from global services such as IAM to the log
   * files. Setting this value to true only delivers global service events to the trail if the trail
   * is multi-Region or if the trail's home Region is the partition leader Region (for example,
   * us-east-1).
   */
  includeGlobalServiceEvents?: boolean;
  /**
   * Specifies whether the trail applies only to the current Region or to all Regions. The default
   * is false. If the trail exists only in the current Region and this value is set to true, shadow
   * trails (replications of the trail) will be created in the other Regions. If the trail exists in
   * all Regions and this value is set to false, the trail will remain in the Region where it was
   * created, and its shadow trails in other Regions will be deleted. As a best practice, consider
   * using trails that log events in all Regions.
   */
  isMultiRegionTrail?: boolean;
  /**
   * Specifies whether log file validation is enabled. The default is false. When you disable log
   * file integrity validation, the chain of digest files is broken after one hour. CloudTrail does
   * not create digest files for log files that were delivered during a period in which log file
   * integrity validation was disabled. For example, if you enable log file integrity validation at
   * noon on January 1, disable it at noon on January 2, and re-enable it at noon on January 10,
   * digest files will not be created for the log files delivered from noon on January 2 to noon on
   * January 10. The same applies whenever
   */
  enableLogFileValidation?: boolean;
  /**
   * Specifies a log group name using an Amazon Resource Name (ARN), a unique identifier that
   * represents the log group to which CloudTrail logs are delivered. You must use a log group that
   * exists in your account. Not required unless you specify CloudWatchLogsRoleArn.
   */
  cloudWatchLogsLogGroupArn?: string;
  /**
   * Specifies the role for the CloudWatch Logs endpoint to assume to write to a user's log group.
   * You must use a role that exists in your account.
   */
  cloudWatchLogsRoleArn?: string;
  /**
   * Specifies the KMS key ID to use to encrypt the logs and digest files delivered by CloudTrail.
   * The value can be an alias name prefixed by "alias/", a fully specified ARN to an alias, a fully
   * specified ARN to a key, or a globally unique identifier. CloudTrail also supports KMS
   * multi-Region keys. For more information about multi-Region keys, see Using multi-Region keys in
   * the Key Management Service Developer Guide. Examples: alias/MyAliasName
   * arn:aws:kms:us-east-2:123456789012:alias/MyAliasName
   * arn:aws:kms:us-east-2:123456789012:key/12345678-1234-1234-1234-123456789012
   * 12345678-1234-1234-1234-123
   */
  kmsKeyId?: string;
  /**
   * Specifies whether the trail is applied to all accounts in an organization in Organizations, or
   * only for the current Amazon Web Services account. The default is false, and cannot be true
   * unless the call is made on behalf of an Amazon Web Services account that is the management
   * account for an organization in Organizations. If the trail is not an organization trail and
   * this is set to true, the trail will be created in all Amazon Web Services accounts that belong
   * to the organization. If the trail is an organization trail and this is set to false, the trail
   * will remain in the current Amazon Web Ser
   */
  isOrganizationTrail?: boolean;
  /**
   * Specifies whether recursive logging is enabled for the trail. If you set RecursiveLogging to
   * false, CloudTrail suppresses events generated by CloudTrail when it delivers log files to your
   * trail's destinations, including Amazon S3 and CloudWatch Logs. The default value is true.
   */
  recursiveLogging?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateTrailRequestSchema: Schema<UpdateTrailRequest> = s.object<UpdateTrailRequest>(
  {
    name: s.string(),
    s3BucketName: s.optional(s.string()),
    s3KeyPrefix: s.optional(s.string()),
    snsTopicName: s.optional(s.string()),
    includeGlobalServiceEvents: s.optional(s.boolean()),
    isMultiRegionTrail: s.optional(s.boolean()),
    enableLogFileValidation: s.optional(s.boolean()),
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
      includeGlobalServiceEvents: "IncludeGlobalServiceEvents",
      isMultiRegionTrail: "IsMultiRegionTrail",
      enableLogFileValidation: "EnableLogFileValidation",
      cloudWatchLogsLogGroupArn: "CloudWatchLogsLogGroupArn",
      cloudWatchLogsRoleArn: "CloudWatchLogsRoleArn",
      kmsKeyId: "KmsKeyId",
      isOrganizationTrail: "IsOrganizationTrail",
      recursiveLogging: "RecursiveLogging",
    },
  },
  { additionalProperties: s.json() },
);
