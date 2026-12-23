import type {
  Annotation,
  Field,
  PluginInput,
  TypeDef,
} from "@varavel/vdl-plugin-sdk";
import { fail } from "@varavel/vdl-plugin-sdk";
import {
  getDeprecationMessage,
  isDeprecated,
} from "@varavel/vdl-plugin-sdk/utils/deprecations";
import {
  getAnnotation,
  hoistAnonymousTypes,
} from "@varavel/vdl-plugin-sdk/utils/ir";
import { requiredValue } from "../../shared/errors";
import {
  toInlineTypeName,
  toLowerFirst,
  toPythonIdentifier,
} from "../../shared/naming";
import type {
  GeneratorContext,
  GeneratorOptions,
  ProcDescriptor,
  ServiceDescriptor,
} from "./types";

/**
 * Builds the HTTP-RPC generation context from the VPP-2 IR.
 *
 * The IR is first run through `hoistAnonymousTypes` — the exact helper the
 * Python models plugin uses — so derived input/output type names always
 * match the generated model classes, including collision suffixes.
 */
export function createGeneratorContext(options: {
  input: PluginInput;
  generatorOptions: GeneratorOptions;
}): GeneratorContext {
  const schema = hoistAnonymousTypes(options.input.ir);
  const typeDefsByName = new Map(schema.types.map((t) => [t.name, t]));

  const services: ServiceDescriptor[] = [];
  for (const typeDef of schema.types) {
    if (!getAnnotation(typeDef.annotations, "httpRpc")) continue;
    services.push(buildServiceDescriptor(typeDef, typeDefsByName));
  }

  assertPythonNamesUnique(services);

  const procs: ProcDescriptor[] = [];
  for (const service of services) procs.push(...service.procs);
  return {
    input: options.input,
    schema,
    options: options.generatorOptions,
    services,
    procs,
  };
}

function buildServiceDescriptor(
  typeDef: TypeDef,
  typeDefsByName: Map<string, TypeDef>,
): ServiceDescriptor {
  const procs: ProcDescriptor[] = [];
  for (const field of typeDef.typeRef.objectFields ?? []) {
    const proc = buildProcDescriptor(typeDef, field, typeDefsByName);
    if (proc) procs.push(proc);
  }

  const pythonName = toPythonIdentifier(typeDef.name);
  assertUsablePythonName(
    pythonName,
    `service ${JSON.stringify(typeDef.name)}`,
    typeDef.position,
  );

  return {
    name: typeDef.name,
    pythonName,
    position: typeDef.position,
    doc: typeDef.doc,
    deprecated: deprecationNote(typeDef.annotations),
    annotations: typeDef.annotations.filter((a) => a.name !== "httpRpc"),
    procs,
  };
}

function buildProcDescriptor(
  serviceType: TypeDef,
  field: Field,
  typeDefsByName: Map<string, TypeDef>,
): ProcDescriptor | undefined {
  if (!getAnnotation(field.annotations, "proc")) return undefined;

  const rpcPythonName = toPythonIdentifier(serviceType.name);
  const pythonName = toPythonIdentifier(field.name);
  assertUsablePythonName(
    pythonName,
    `procedure ${JSON.stringify(`${serviceType.name}.${field.name}`)}`,
    field.position,
  );

  const procFields = resolveProcFields(field, typeDefsByName);
  const inputField = findField(procFields, "input");
  const outputField = findField(procFields, "output");
  const procTypeName = toInlineTypeName(serviceType.name, field.name);

  return {
    rpcName: serviceType.name,
    rpcPythonName,
    name: field.name,
    pythonName,
    rpcRoute: toLowerFirst(serviceType.name),
    path: `/${toLowerFirst(serviceType.name)}/${field.name}`,
    inputTypeName: inputField
      ? resolvePayloadTypeName(inputField, procTypeName, "input")
      : undefined,
    outputTypeName: outputField
      ? resolvePayloadTypeName(outputField, procTypeName, "output")
      : undefined,
    position: field.position,
    doc: field.doc,
    deprecated: deprecationNote(field.annotations),
    annotations: field.annotations.filter((a) => a.name !== "proc"),
  };
}

/**
 * Returns the fields of a procedure object after hoisting. The procedure
 * field normally references a hoisted named type; an inline object is
 * accepted as a fallback for synthetic IRs.
 */
function resolveProcFields(
  field: Field,
  typeDefsByName: Map<string, TypeDef>,
): Field[] {
  if (field.typeRef.kind === "type") {
    const typeName = requiredValue(
      field.typeRef.typeName,
      `Procedure ${JSON.stringify(field.name)} references a named type without a name.`,
      field.position,
    );
    const procType = requiredValue(
      typeDefsByName.get(typeName),
      `Procedure ${JSON.stringify(field.name)} references unknown hoisted type ${JSON.stringify(typeName)}.`,
      field.position,
    );
    return procType.typeRef.objectFields ?? [];
  }
  return field.typeRef.objectFields ?? [];
}

function resolvePayloadTypeName(
  payloadField: Field,
  procTypeName: string,
  payloadName: "input" | "output",
): string {
  if (payloadField.typeRef.kind === "type" && payloadField.typeRef.typeName) {
    return payloadField.typeRef.typeName;
  }
  return toInlineTypeName(procTypeName, payloadName);
}

function findField(fields: Field[], name: string): Field | undefined {
  return fields.find((field) => field.name === name);
}

function deprecationNote(annotations: Annotation[]): string | undefined {
  if (!isDeprecated(annotations)) return undefined;
  return getDeprecationMessage(annotations) ?? "";
}

function assertUsablePythonName(
  pythonName: string,
  description: string,
  position: TypeDef["position"],
): void {
  if (!pythonName || pythonName === "_") {
    fail(`Cannot derive a valid Python name for ${description}.`, position);
  }
}

function assertPythonNamesUnique(services: ServiceDescriptor[]): void {
  const serviceNames = new Map<string, ServiceDescriptor>();

  for (const service of services) {
    const existingService = serviceNames.get(service.pythonName);
    if (existingService) {
      fail(
        `Services ${JSON.stringify(existingService.name)} and ${JSON.stringify(service.name)} both convert to Python client attribute ${JSON.stringify(service.pythonName)}.`,
        service.position,
      );
    }
    serviceNames.set(service.pythonName, service);

    const procNames = new Set<string>();
    for (const proc of service.procs) {
      if (procNames.has(proc.pythonName)) {
        fail(
          `Procedures in service ${JSON.stringify(service.name)} collide on Python attribute ${JSON.stringify(proc.pythonName)}.`,
          proc.position,
        );
      }
      procNames.add(proc.pythonName);
    }
  }
}
