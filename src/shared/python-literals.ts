/**
 * Renders a plain JSON-compatible value as a Python literal.
 */
export function renderPythonLiteral(value: unknown): string {
  if (value === null || value === undefined) return "None";
  if (typeof value === "boolean") return value ? "True" : "False";
  if (typeof value === "number") return String(value);
  if (typeof value === "string") return JSON.stringify(value);
  if (Array.isArray(value)) {
    return `[${value.map((item) => renderPythonLiteral(item)).join(", ")}]`;
  }
  if (typeof value === "object") {
    const record = value as Record<string, unknown>;
    const entries = Object.keys(record).map(
      (key) => `${JSON.stringify(key)}: ${renderPythonLiteral(record[key])}`,
    );
    return `{${entries.join(", ")}}`;
  }
  return JSON.stringify(String(value));
}
