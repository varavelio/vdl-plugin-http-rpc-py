import type { PluginOutputFile } from "@varavel/vdl-plugin-sdk";
import type { GeneratorContext } from "../model/types";
import { generateClientFile, generateInitFile } from "./files/client/generate";

/**
 * Emits the generated files for the prepared HTTP-RPC context. Schemas
 * without procedures emit no files, matching the Go/TypeScript plugins.
 */
export function generateFiles(context: GeneratorContext): PluginOutputFile[] {
  if (context.procs.length === 0) {
    return [];
  }
  return [generateClientFile(context), generateInitFile(context)];
}
