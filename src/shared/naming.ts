import * as strings from "@varavel/vdl-plugin-sdk/utils/strings";

const PYTHON_KEYWORDS = new Set([
  "False",
  "None",
  "True",
  "and",
  "as",
  "assert",
  "async",
  "await",
  "break",
  "class",
  "continue",
  "def",
  "del",
  "elif",
  "else",
  "except",
  "finally",
  "for",
  "from",
  "global",
  "if",
  "import",
  "in",
  "is",
  "lambda",
  "nonlocal",
  "not",
  "or",
  "pass",
  "raise",
  "return",
  "try",
  "while",
  "with",
  "yield",
]);

/**
 * Converts a VDL name to a valid Python identifier in snake_case.
 */
export function toPythonIdentifier(name: string): string {
  const snake = strings.snakeCase(name);
  const escaped = PYTHON_KEYWORDS.has(snake) ? `${snake}_` : snake;
  return /^[0-9]/.test(escaped) ? `_${escaped}` : escaped;
}

/**
 * Applies the VPP-2 route rule: lowercases the first character only.
 */
export function toLowerFirst(value: string): string {
  if (value.length === 0) return value;
  return value.charAt(0).toLowerCase() + value.slice(1);
}

/**
 * Derives the conventional generated type name for an inline object nested
 * under a parent named type. This mirrors `hoistAnonymousTypes` naming.
 */
export function toInlineTypeName(
  parentTypeName: string,
  fieldName: string,
): string {
  return `${parentTypeName}${strings.pascalCase(fieldName)}`;
}

/**
 * Reports whether a value is a valid Python module path, absolute
 * (`gen.types`) or relative (`.types`, `..types`, `.`, `..`). The value is
 * used exactly as provided; only its syntax is checked here.
 */
export function isPythonModulePath(value: string): boolean {
  return (
    value.length > 0 &&
    /^\.*([A-Za-z_][A-Za-z0-9_]*(\.[A-Za-z_][A-Za-z0-9_]*)*)?$/u.test(value)
  );
}
