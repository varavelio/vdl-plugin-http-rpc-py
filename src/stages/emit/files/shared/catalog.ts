import { unwrapLiteral } from "@varavel/vdl-plugin-sdk/utils/ir";
import { renderPythonLiteral } from "../../../../shared/python-literals";
import type { GeneratorContext } from "../../../model/types";

/**
 * Renders the generated Python procedure catalogs (`VDL_PROCS` and
 * `VDL_PATHS`) embedded into the client module.
 */
export function renderCatalogSource(context: GeneratorContext): string {
  const lines: string[] = [];

  lines.push(
    "# ---------------------------------------------------------------------------",
  );
  lines.push("# RPC Catalog");
  lines.push(
    "# ---------------------------------------------------------------------------",
  );
  lines.push("");
  lines.push("VDL_PROCS: tuple[ProcDefinition, ...] = (");

  for (const proc of context.procs) {
    const annotations = proc.annotations
      .map((annotation) => {
        const argument = annotation.argument
          ? `, argument=${renderPythonLiteral(unwrapLiteral(annotation.argument))}`
          : "";
        return `Annotation(name=${renderPythonLiteral(annotation.name)}${argument})`;
      })
      .join(", ");
    lines.push("    ProcDefinition(");
    lines.push(`        rpc_name=${renderPythonLiteral(proc.rpcName)},`);
    lines.push(`        rpc_route=${renderPythonLiteral(proc.rpcRoute)},`);
    lines.push(`        name=${renderPythonLiteral(proc.name)},`);
    lines.push(`        path=${renderPythonLiteral(proc.path)},`);
    lines.push(`        has_input=${proc.inputTypeName ? "True" : "False"},`);
    lines.push(`        has_output=${proc.outputTypeName ? "True" : "False"},`);
    lines.push(
      `        annotations=${annotations ? `(${annotations},)` : "()"},`,
    );
    lines.push("    ),");
  }

  lines.push(")");
  lines.push("");
  lines.push("VDL_PATHS: dict[str, dict[str, str]] = {");

  for (const service of context.services) {
    lines.push(`    ${renderPythonLiteral(service.name)}: {`);
    for (const proc of service.procs) {
      lines.push(
        `        ${renderPythonLiteral(proc.name)}: ${renderPythonLiteral(proc.path)},`,
      );
    }
    lines.push("    },");
  }

  lines.push("}");

  return lines.join("\n");
}
