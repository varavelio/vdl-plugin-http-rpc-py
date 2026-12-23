import type { Annotation } from "@varavel/vdl-plugin-sdk";
import {
  getDeprecationMessage,
  isDeprecated,
} from "@varavel/vdl-plugin-sdk/utils/deprecations";

const DEFAULT_DEPRECATED_MESSAGE =
  "This symbol is deprecated and should not be used in new code.";

/**
 * Builds `#` comment lines for a generated Python definition from its
 * docstring and deprecation metadata.
 */
export function buildPythonCommentLines(options: {
  doc?: string;
  annotations?: Annotation[];
  fallback?: string;
}): string[] {
  const lines = (options.doc ?? options.fallback ?? "").split("\n");
  if (isDeprecated(options.annotations)) {
    lines.push(
      `Deprecated: ${getDeprecationMessage(options.annotations) ?? DEFAULT_DEPRECATED_MESSAGE}`,
    );
  }
  return lines
    .map((line) => line.replace(/\s+$/u, ""))
    .filter((line, index, all) => !(index === all.length - 1 && line === ""))
    .map((line) => (line ? `# ${line}` : "#"));
}
