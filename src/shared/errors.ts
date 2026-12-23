import type { Position } from "@varavel/vdl-plugin-sdk";
import { fail } from "@varavel/vdl-plugin-sdk";

/**
 * Returns a required value or fails generation with the given message.
 */
export function requiredValue<T>(
  value: T | undefined | null,
  message: string,
  position?: Position,
): T {
  if (value === undefined || value === null) {
    return fail(message, position);
  }
  return value;
}
