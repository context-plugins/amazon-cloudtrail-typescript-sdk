import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The delivery status. */
export const DeliveryStatus = {
  Success: "SUCCESS",
  Failed: "FAILED",
  FailedSigningFile: "FAILED_SIGNING_FILE",
  Pending: "PENDING",
  ResourceNotFound: "RESOURCE_NOT_FOUND",
  AccessDenied: "ACCESS_DENIED",
  AccessDeniedSigningFile: "ACCESS_DENIED_SIGNING_FILE",
  Cancelled: "CANCELLED",
  Unknown: "UNKNOWN",
} as const;
export type DeliveryStatus = (typeof DeliveryStatus)[keyof typeof DeliveryStatus] | (string & {});

export const deliveryStatusSchema: EnumSchema<DeliveryStatus> = s.enumOf<DeliveryStatus>(DeliveryStatus);
