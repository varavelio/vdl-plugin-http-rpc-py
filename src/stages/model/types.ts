import type {
  Annotation,
  IrSchema,
  PluginInput,
  Position,
} from "@varavel/vdl-plugin-sdk";

/**
 * Resolved user-facing plugin options.
 *
 * This plugin generates a client only. `target` is accepted (and validated)
 * for configuration familiarity with the Go/TypeScript HTTP-RPC plugins.
 */
export interface GeneratorOptions {
  target: "client";
  typesImport: string;
}

/**
 * Structured descriptor for a VPP-2 procedure discovered in the IR.
 */
export interface ProcDescriptor {
  rpcName: string;
  /** Python snake_case service attribute name. */
  rpcPythonName: string;
  name: string;
  /** Python snake_case procedure attribute name. */
  pythonName: string;
  /** Lower-first RPC route segment (`lowerFirst(rpcName)`). */
  rpcRoute: string;
  /** Canonical relative path, for example `/calculator/add`. */
  path: string;
  inputTypeName?: string;
  outputTypeName?: string;
  position: Position;
  doc?: string;
  deprecated?: string;
  /** Non-marker annotations preserved for catalog and interceptors. */
  annotations: Annotation[];
}

/**
 * Structured descriptor for an `@httpRpc` service type.
 */
export interface ServiceDescriptor {
  name: string;
  /** Python snake_case attribute name on the generated client. */
  pythonName: string;
  position: Position;
  doc?: string;
  deprecated?: string;
  annotations: Annotation[];
  procs: ProcDescriptor[];
}

/**
 * Canonical generation context shared by emission stages.
 */
export interface GeneratorContext {
  input: PluginInput;
  schema: IrSchema;
  options: GeneratorOptions;
  services: ServiceDescriptor[];
  procs: ProcDescriptor[];
}
