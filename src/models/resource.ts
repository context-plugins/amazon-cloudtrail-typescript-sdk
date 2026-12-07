import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Resource = {
  /**
   * The type of a resource referenced by the event returned. When the resource type cannot be
   * determined, null is returned. Some examples of resource types are: Instance for EC2, Trail for
   * CloudTrail, DBInstance for Amazon RDS, and AccessKey for IAM. To learn more about how to look
   * up and filter events by the resource types supported for a service, see Filtering CloudTrail
   * Events.
   */
  resourceType?: string;
  /**
   * The name of the resource referenced by the event returned. These are user-created names whose
   * values will depend on the environment. For example, the resource name might be
   * "auto-scaling-test-group" for an Auto Scaling Group or "i-1234567" for an EC2 Instance.
   */
  resourceName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceSchema: Schema<Resource> = s.object<Resource>(
  {
    resourceType: s.optional(s.string()),
    resourceName: s.optional(s.string()),
    _keysMap: {
      resourceType: "ResourceType",
      resourceName: "ResourceName",
    },
  },
  { additionalProperties: s.json() },
);
