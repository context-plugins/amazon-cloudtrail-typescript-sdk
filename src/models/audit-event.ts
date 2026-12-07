import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AuditEvent = {
  /** The original event ID from the source event. */
  id: string;
  /**
   * The content of an audit event that comes from the event, such as userIdentity, userAgent, and
   * eventSource.
   */
  eventData: string;
  /**
   * A checksum is a base64-SHA256 algorithm that helps you verify that CloudTrail receives the
   * event that matches with the checksum. Calculate the checksum by running a command like the
   * following: printf %s $eventdata | openssl dgst -binary -sha256 | base64
   */
  eventDataChecksum?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const auditEventSchema: Schema<AuditEvent> = s.object<AuditEvent>(
  {
    id: s.string(),
    eventData: s.string(),
    eventDataChecksum: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
