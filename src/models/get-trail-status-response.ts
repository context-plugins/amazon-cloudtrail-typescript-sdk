import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetTrailStatusResponse = {
  /** Whether the CloudTrail trail is currently logging Amazon Web Services API calls. */
  isLogging?: boolean;
  /**
   * Displays any Amazon S3 error that CloudTrail encountered when attempting to deliver log files
   * to the designated bucket. For more information, see Error Responses in the Amazon S3 API
   * Reference. This error occurs only when there is a problem with the destination S3 bucket, and
   * does not occur for requests that time out. To resolve the issue, fix the bucket policy so that
   * CloudTrail can write to the bucket; or create a new bucket and call UpdateTrail to specify the
   * new bucket.
   */
  latestDeliveryError?: string;
  /**
   * Displays any Amazon SNS error that CloudTrail encountered when attempting to send a
   * notification. For more information about Amazon SNS errors, see the Amazon SNS Developer Guide.
   */
  latestNotificationError?: string;
  /**
   * Specifies the date and time that CloudTrail last delivered log files to an account's Amazon S3
   * bucket.
   */
  latestDeliveryTime?: Date;
  /**
   * Specifies the date and time of the most recent Amazon SNS notification that CloudTrail has
   * written a new log file to an account's Amazon S3 bucket.
   */
  latestNotificationTime?: Date;
  /**
   * Specifies the most recent date and time when CloudTrail started recording API calls for an
   * Amazon Web Services account.
   */
  startLoggingTime?: Date;
  /**
   * Specifies the most recent date and time when CloudTrail stopped recording API calls for an
   * Amazon Web Services account.
   */
  stopLoggingTime?: Date;
  /**
   * Displays any CloudWatch Logs error that CloudTrail encountered when attempting to deliver logs
   * to CloudWatch Logs.
   */
  latestCloudWatchLogsDeliveryError?: string;
  /** Displays the most recent date and time when CloudTrail delivered logs to CloudWatch Logs. */
  latestCloudWatchLogsDeliveryTime?: Date;
  /**
   * Specifies the date and time that CloudTrail last delivered a digest file to an account's Amazon
   * S3 bucket.
   */
  latestDigestDeliveryTime?: Date;
  /**
   * Displays any Amazon S3 error that CloudTrail encountered when attempting to deliver a digest
   * file to the designated bucket. For more information, see Error Responses in the Amazon S3 API
   * Reference. This error occurs only when there is a problem with the destination S3 bucket, and
   * does not occur for requests that time out. To resolve the issue, fix the bucket policy so that
   * CloudTrail can write to the bucket; or create a new bucket and call UpdateTrail to specify the
   * new bucket.
   */
  latestDigestDeliveryError?: string;
  /** This field is no longer in use. */
  latestDeliveryAttemptTime?: string;
  /** This field is no longer in use. */
  latestNotificationAttemptTime?: string;
  /** This field is no longer in use. */
  latestNotificationAttemptSucceeded?: string;
  /** This field is no longer in use. */
  latestDeliveryAttemptSucceeded?: string;
  /** This field is no longer in use. */
  timeLoggingStarted?: string;
  /** This field is no longer in use. */
  timeLoggingStopped?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTrailStatusResponseSchema: Schema<GetTrailStatusResponse> = s.object<GetTrailStatusResponse>(
  {
    isLogging: s.optional(s.boolean()),
    latestDeliveryError: s.optional(s.string()),
    latestNotificationError: s.optional(s.string()),
    latestDeliveryTime: s.optional(s.dateTime()),
    latestNotificationTime: s.optional(s.dateTime()),
    startLoggingTime: s.optional(s.dateTime()),
    stopLoggingTime: s.optional(s.dateTime()),
    latestCloudWatchLogsDeliveryError: s.optional(s.string()),
    latestCloudWatchLogsDeliveryTime: s.optional(s.dateTime()),
    latestDigestDeliveryTime: s.optional(s.dateTime()),
    latestDigestDeliveryError: s.optional(s.string()),
    latestDeliveryAttemptTime: s.optional(s.string()),
    latestNotificationAttemptTime: s.optional(s.string()),
    latestNotificationAttemptSucceeded: s.optional(s.string()),
    latestDeliveryAttemptSucceeded: s.optional(s.string()),
    timeLoggingStarted: s.optional(s.string()),
    timeLoggingStopped: s.optional(s.string()),
    _keysMap: {
      isLogging: "IsLogging",
      latestDeliveryError: "LatestDeliveryError",
      latestNotificationError: "LatestNotificationError",
      latestDeliveryTime: "LatestDeliveryTime",
      latestNotificationTime: "LatestNotificationTime",
      startLoggingTime: "StartLoggingTime",
      stopLoggingTime: "StopLoggingTime",
      latestCloudWatchLogsDeliveryError: "LatestCloudWatchLogsDeliveryError",
      latestCloudWatchLogsDeliveryTime: "LatestCloudWatchLogsDeliveryTime",
      latestDigestDeliveryTime: "LatestDigestDeliveryTime",
      latestDigestDeliveryError: "LatestDigestDeliveryError",
      latestDeliveryAttemptTime: "LatestDeliveryAttemptTime",
      latestNotificationAttemptTime: "LatestNotificationAttemptTime",
      latestNotificationAttemptSucceeded: "LatestNotificationAttemptSucceeded",
      latestDeliveryAttemptSucceeded: "LatestDeliveryAttemptSucceeded",
      timeLoggingStarted: "TimeLoggingStarted",
      timeLoggingStopped: "TimeLoggingStopped",
    },
  },
  { additionalProperties: s.json() },
);
