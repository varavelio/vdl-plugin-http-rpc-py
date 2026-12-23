import type { PluginInput, PluginOutput } from "@varavel/vdl-plugin-sdk";
import { assertValidIrForHttpRpc } from "@varavel/vdl-plugin-sdk/utils/rpc";
import { generateFiles } from "./stages/emit/generate-files";
import { createGeneratorContext } from "./stages/model/build-context";
import { resolveGeneratorOptions } from "./stages/options/resolve";

/**
 * Runs the complete VPP-2 HTTP-RPC Python client generation pipeline:
 * options resolution, SDK IR validation, modeling, then file emission.
 */
export function generate(input: PluginInput): PluginOutput {
  const generatorOptions = resolveGeneratorOptions(input);
  assertValidIrForHttpRpc(input.ir);
  const context = createGeneratorContext({ input, generatorOptions });
  return { files: generateFiles(context) };
}
