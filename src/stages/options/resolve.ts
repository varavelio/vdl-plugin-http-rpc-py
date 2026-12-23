import type { PluginInput } from "@varavel/vdl-plugin-sdk";
import { assert } from "@varavel/vdl-plugin-sdk";
import * as options from "@varavel/vdl-plugin-sdk/utils/options";
import { isPythonModulePath } from "../../shared/naming";
import type { GeneratorOptions } from "../model/types";

/**
 * Resolves and validates the raw plugin options.
 *
 * - `target` defaults to `"client"`; any other value is rejected because
 *   this plugin is client-only for now.
 * - `typesImport` is an absolute Python module path (for example
 *   `"gen.types"` or `"gen"`). Empty means the generated models live in the
 *   same Python package as the generated client, so a relative import
 *   (`from . import ...`) is emitted.
 */
export function resolveGeneratorOptions(input: PluginInput): GeneratorOptions {
  const target = options
    .getOptionString(input.options, "target", "client")
    .trim();
  assert(
    target === "client",
    `Invalid option "target" ${JSON.stringify(target)}. This plugin generates a client only; use "client" or omit the option.`,
  );

  const typesImport = options
    .getOptionString(input.options, "typesImport", "")
    .trim();
  assert(
    typesImport === "" || isPythonModulePath(typesImport),
    `Invalid option "typesImport" ${JSON.stringify(typesImport)}. Use an absolute Python module path such as "gen" or "gen.types", or omit it to import types from the same package.`,
  );

  return { target: "client", typesImport };
}
