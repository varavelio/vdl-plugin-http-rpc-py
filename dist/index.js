var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  generate: () => generate2
});
module.exports = __toCommonJS(index_exports);

// node_modules/@varavel/vdl-plugin-sdk/dist/core/errors.js
var _a;
var PluginError = (_a = class extends Error {
  constructor(message, position) {
    super(message);
    this.name = "PluginError";
    this.position = position;
  }
}, __name(_a, "PluginError"), _a);
function fail(message, position) {
  throw new PluginError(message, position);
}
__name(fail, "fail");
function assert(condition, message, position) {
  if (!condition) throw new PluginError(message, position);
}
__name(assert, "assert");

// node_modules/@varavel/vdl-plugin-sdk/dist/core/define-plugin.js
function definePlugin(handler) {
  return (input) => {
    try {
      return handler(input);
    } catch (error) {
      return {
        files: [],
        errors: [toPluginError(error)]
      };
    }
  };
}
__name(definePlugin, "definePlugin");
function toPluginError(error) {
  if (error instanceof PluginError) return {
    message: error.message,
    position: error.position
  };
  if (error instanceof Error) return { message: error.message };
  return { message: "An unknown generation error occurred." };
}
__name(toPluginError, "toPluginError");

// node_modules/@varavel/vdl-plugin-sdk/dist/core/types/enums.js
var EnumValueType = {
  /**
  * Represents the String member of the EnumValueType enum.
  */
  String: "string",
  /**
  * Represents the Int member of the EnumValueType enum.
  */
  Int: "int",
  /**
  * Returns every declared EnumValueType value in definition order.
  */
  values() {
    return ["string", "int"];
  },
  /**
  * Parses a JSON string into a validated and hydrated EnumValueType value.
  */
  parse(json) {
    const input = _vdl.parseJson(json);
    const error = EnumValueType.validate(input);
    if (error !== null) throw new Error(error);
    return EnumValueType.hydrate(input);
  },
  /**
  * Performs structural enum validation only (membership in EnumValueType); it does not enforce business rules.
  */
  validate(input, path = "EnumValueType") {
    if (!_vdl.arrayIncludes(EnumValueType.values(), input)) return `${path}: invalid value "${String(input)}" for EnumValueType enum`;
    return null;
  },
  /**
  * Hydrates a validated EnumValueType value. Enums return the input unchanged to keep the generated API uniform.
  */
  hydrate(input) {
    return input;
  }
};
var LiteralKind = {
  /**
  * Represents the String member of the LiteralKind enum.
  */
  String: "string",
  /**
  * Represents the Int member of the LiteralKind enum.
  */
  Int: "int",
  /**
  * Represents the Float member of the LiteralKind enum.
  */
  Float: "float",
  /**
  * Represents the Bool member of the LiteralKind enum.
  */
  Bool: "bool",
  /**
  * Represents the Object member of the LiteralKind enum.
  */
  Object: "object",
  /**
  * Represents the Array member of the LiteralKind enum.
  */
  Array: "array",
  /**
  * Returns every declared LiteralKind value in definition order.
  */
  values() {
    return [
      "string",
      "int",
      "float",
      "bool",
      "object",
      "array"
    ];
  },
  /**
  * Parses a JSON string into a validated and hydrated LiteralKind value.
  */
  parse(json) {
    const input = _vdl.parseJson(json);
    const error = LiteralKind.validate(input);
    if (error !== null) throw new Error(error);
    return LiteralKind.hydrate(input);
  },
  /**
  * Performs structural enum validation only (membership in LiteralKind); it does not enforce business rules.
  */
  validate(input, path = "LiteralKind") {
    if (!_vdl.arrayIncludes(LiteralKind.values(), input)) return `${path}: invalid value "${String(input)}" for LiteralKind enum`;
    return null;
  },
  /**
  * Hydrates a validated LiteralKind value. Enums return the input unchanged to keep the generated API uniform.
  */
  hydrate(input) {
    return input;
  }
};
var PrimitiveType = {
  /**
  * Represents the String member of the PrimitiveType enum.
  */
  String: "string",
  /**
  * Represents the Int member of the PrimitiveType enum.
  */
  Int: "int",
  /**
  * Represents the Float member of the PrimitiveType enum.
  */
  Float: "float",
  /**
  * Represents the Bool member of the PrimitiveType enum.
  */
  Bool: "bool",
  /**
  * Represents the Datetime member of the PrimitiveType enum.
  */
  Datetime: "datetime",
  /**
  * Returns every declared PrimitiveType value in definition order.
  */
  values() {
    return [
      "string",
      "int",
      "float",
      "bool",
      "datetime"
    ];
  },
  /**
  * Parses a JSON string into a validated and hydrated PrimitiveType value.
  */
  parse(json) {
    const input = _vdl.parseJson(json);
    const error = PrimitiveType.validate(input);
    if (error !== null) throw new Error(error);
    return PrimitiveType.hydrate(input);
  },
  /**
  * Performs structural enum validation only (membership in PrimitiveType); it does not enforce business rules.
  */
  validate(input, path = "PrimitiveType") {
    if (!_vdl.arrayIncludes(PrimitiveType.values(), input)) return `${path}: invalid value "${String(input)}" for PrimitiveType enum`;
    return null;
  },
  /**
  * Hydrates a validated PrimitiveType value. Enums return the input unchanged to keep the generated API uniform.
  */
  hydrate(input) {
    return input;
  }
};
var TypeKind = {
  /**
  * Represents the Primitive member of the TypeKind enum.
  */
  Primitive: "primitive",
  /**
  * Represents the Type member of the TypeKind enum.
  */
  Type: "type",
  /**
  * Represents the Enum member of the TypeKind enum.
  */
  Enum: "enum",
  /**
  * Represents the Array member of the TypeKind enum.
  */
  Array: "array",
  /**
  * Represents the Map member of the TypeKind enum.
  */
  Map: "map",
  /**
  * Represents the Object member of the TypeKind enum.
  */
  Object: "object",
  /**
  * Returns every declared TypeKind value in definition order.
  */
  values() {
    return [
      "primitive",
      "type",
      "enum",
      "array",
      "map",
      "object"
    ];
  },
  /**
  * Parses a JSON string into a validated and hydrated TypeKind value.
  */
  parse(json) {
    const input = _vdl.parseJson(json);
    const error = TypeKind.validate(input);
    if (error !== null) throw new Error(error);
    return TypeKind.hydrate(input);
  },
  /**
  * Performs structural enum validation only (membership in TypeKind); it does not enforce business rules.
  */
  validate(input, path = "TypeKind") {
    if (!_vdl.arrayIncludes(TypeKind.values(), input)) return `${path}: invalid value "${String(input)}" for TypeKind enum`;
    return null;
  },
  /**
  * Hydrates a validated TypeKind value. Enums return the input unchanged to keep the generated API uniform.
  */
  hydrate(input) {
    return input;
  }
};
var _vdl = {
  /**
  * Parses JSON text and wraps syntax failures in a stable generated error message.
  */
  parseJson(json) {
    try {
      return JSON.parse(json);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      throw new Error(`Invalid JSON input: ${message}`);
    }
  },
  /**
  * Checks whether an array contains a value using strict equality.
  */
  arrayIncludes(values, value) {
    for (let index = 0; index < values.length; index += 1) if (values[index] === value) return true;
    return false;
  }
};

// node_modules/@varavel/vdl-plugin-sdk/dist/core/types/types.js
var Annotation = {
  /**
  * Parses a JSON string into a validated and hydrated Annotation value.
  */
  parse(json) {
    const input = _vdl2.parseJson(json);
    const error = Annotation.validate(input);
    if (error !== null) throw new Error(error);
    return Annotation.hydrate(input);
  },
  /**
  * Performs structural validation for Annotation (required field presence and basic type shape only); it does not enforce business rules.
  */
  validate(input, path = "Annotation") {
    if (!_vdl2.isRecord(input)) return `${path}: expected object, got ${_vdl2.describeValue(input)}`;
    const record0 = input;
    const fieldPath0_0 = `${path}.position`;
    if (!_vdl2.hasOwn(record0, "position") || record0["position"] === void 0) return `${fieldPath0_0}: required field is missing`;
    {
      const error = Position.validate(record0["position"], fieldPath0_0);
      if (error !== null) return error;
    }
    const fieldPath0_1 = `${path}.name`;
    if (!_vdl2.hasOwn(record0, "name") || record0["name"] === void 0) return `${fieldPath0_1}: required field is missing`;
    if (typeof record0["name"] !== "string") return `${fieldPath0_1}: expected string, got ${_vdl2.describeValue(record0["name"])}`;
    const fieldPath0_2 = `${path}.argument`;
    if (_vdl2.hasOwn(record0, "argument") && record0["argument"] !== void 0) {
      const error = LiteralValue.validate(record0["argument"], fieldPath0_2);
      if (error !== null) return error;
    }
    return null;
  },
  /**
  * Hydrates a validated Annotation value into its runtime representation.
  */
  hydrate(input) {
    return _vdl2.withOptional({
      position: Position.hydrate(input.position),
      name: input.name
    }, "argument", input.argument === void 0 ? void 0 : LiteralValue.hydrate(input.argument));
  }
};
var ConstantDef = {
  /**
  * Parses a JSON string into a validated and hydrated ConstantDef value.
  */
  parse(json) {
    const input = _vdl2.parseJson(json);
    const error = ConstantDef.validate(input);
    if (error !== null) throw new Error(error);
    return ConstantDef.hydrate(input);
  },
  /**
  * Performs structural validation for ConstantDef (required field presence and basic type shape only); it does not enforce business rules.
  */
  validate(input, path = "ConstantDef") {
    if (!_vdl2.isRecord(input)) return `${path}: expected object, got ${_vdl2.describeValue(input)}`;
    const record0 = input;
    const fieldPath0_0 = `${path}.position`;
    if (!_vdl2.hasOwn(record0, "position") || record0["position"] === void 0) return `${fieldPath0_0}: required field is missing`;
    {
      const error = Position.validate(record0["position"], fieldPath0_0);
      if (error !== null) return error;
    }
    const fieldPath0_1 = `${path}.name`;
    if (!_vdl2.hasOwn(record0, "name") || record0["name"] === void 0) return `${fieldPath0_1}: required field is missing`;
    if (typeof record0["name"] !== "string") return `${fieldPath0_1}: expected string, got ${_vdl2.describeValue(record0["name"])}`;
    const fieldPath0_2 = `${path}.doc`;
    if (_vdl2.hasOwn(record0, "doc") && record0["doc"] !== void 0) {
      if (typeof record0["doc"] !== "string") return `${fieldPath0_2}: expected string, got ${_vdl2.describeValue(record0["doc"])}`;
    }
    const fieldPath0_3 = `${path}.annotations`;
    if (!_vdl2.hasOwn(record0, "annotations") || record0["annotations"] === void 0) return `${fieldPath0_3}: required field is missing`;
    if (!Array.isArray(record0["annotations"])) return `${fieldPath0_3}: expected array, got ${_vdl2.describeValue(record0["annotations"])}`;
    for (let index1 = 0; index1 < record0["annotations"].length; index1 += 1) {
      const itemPath1 = `${fieldPath0_3}[${index1}]`;
      {
        const error = Annotation.validate(record0["annotations"][index1], itemPath1);
        if (error !== null) return error;
      }
    }
    const fieldPath0_4 = `${path}.value`;
    if (!_vdl2.hasOwn(record0, "value") || record0["value"] === void 0) return `${fieldPath0_4}: required field is missing`;
    {
      const error = LiteralValue.validate(record0["value"], fieldPath0_4);
      if (error !== null) return error;
    }
    return null;
  },
  /**
  * Hydrates a validated ConstantDef value into its runtime representation.
  */
  hydrate(input) {
    return _vdl2.withOptional({
      position: Position.hydrate(input.position),
      name: input.name,
      annotations: input.annotations.map((item1) => Annotation.hydrate(item1)),
      value: LiteralValue.hydrate(input.value)
    }, "doc", input.doc === void 0 ? void 0 : input.doc);
  }
};
var EnumDef = {
  /**
  * Parses a JSON string into a validated and hydrated EnumDef value.
  */
  parse(json) {
    const input = _vdl2.parseJson(json);
    const error = EnumDef.validate(input);
    if (error !== null) throw new Error(error);
    return EnumDef.hydrate(input);
  },
  /**
  * Performs structural validation for EnumDef (required field presence and basic type shape only); it does not enforce business rules.
  */
  validate(input, path = "EnumDef") {
    if (!_vdl2.isRecord(input)) return `${path}: expected object, got ${_vdl2.describeValue(input)}`;
    const record0 = input;
    const fieldPath0_0 = `${path}.position`;
    if (!_vdl2.hasOwn(record0, "position") || record0["position"] === void 0) return `${fieldPath0_0}: required field is missing`;
    {
      const error = Position.validate(record0["position"], fieldPath0_0);
      if (error !== null) return error;
    }
    const fieldPath0_1 = `${path}.name`;
    if (!_vdl2.hasOwn(record0, "name") || record0["name"] === void 0) return `${fieldPath0_1}: required field is missing`;
    if (typeof record0["name"] !== "string") return `${fieldPath0_1}: expected string, got ${_vdl2.describeValue(record0["name"])}`;
    const fieldPath0_2 = `${path}.doc`;
    if (_vdl2.hasOwn(record0, "doc") && record0["doc"] !== void 0) {
      if (typeof record0["doc"] !== "string") return `${fieldPath0_2}: expected string, got ${_vdl2.describeValue(record0["doc"])}`;
    }
    const fieldPath0_3 = `${path}.annotations`;
    if (!_vdl2.hasOwn(record0, "annotations") || record0["annotations"] === void 0) return `${fieldPath0_3}: required field is missing`;
    if (!Array.isArray(record0["annotations"])) return `${fieldPath0_3}: expected array, got ${_vdl2.describeValue(record0["annotations"])}`;
    for (let index1 = 0; index1 < record0["annotations"].length; index1 += 1) {
      const itemPath1 = `${fieldPath0_3}[${index1}]`;
      {
        const error = Annotation.validate(record0["annotations"][index1], itemPath1);
        if (error !== null) return error;
      }
    }
    const fieldPath0_4 = `${path}.enumType`;
    if (!_vdl2.hasOwn(record0, "enumType") || record0["enumType"] === void 0) return `${fieldPath0_4}: required field is missing`;
    {
      const error = EnumValueType.validate(record0["enumType"], fieldPath0_4);
      if (error !== null) return error;
    }
    const fieldPath0_5 = `${path}.members`;
    if (!_vdl2.hasOwn(record0, "members") || record0["members"] === void 0) return `${fieldPath0_5}: required field is missing`;
    if (!Array.isArray(record0["members"])) return `${fieldPath0_5}: expected array, got ${_vdl2.describeValue(record0["members"])}`;
    for (let index1 = 0; index1 < record0["members"].length; index1 += 1) {
      const itemPath1 = `${fieldPath0_5}[${index1}]`;
      {
        const error = EnumMember.validate(record0["members"][index1], itemPath1);
        if (error !== null) return error;
      }
    }
    return null;
  },
  /**
  * Hydrates a validated EnumDef value into its runtime representation.
  */
  hydrate(input) {
    return _vdl2.withOptional({
      position: Position.hydrate(input.position),
      name: input.name,
      annotations: input.annotations.map((item1) => Annotation.hydrate(item1)),
      enumType: EnumValueType.hydrate(input.enumType),
      members: input.members.map((item1) => EnumMember.hydrate(item1))
    }, "doc", input.doc === void 0 ? void 0 : input.doc);
  }
};
var EnumMember = {
  /**
  * Parses a JSON string into a validated and hydrated EnumMember value.
  */
  parse(json) {
    const input = _vdl2.parseJson(json);
    const error = EnumMember.validate(input);
    if (error !== null) throw new Error(error);
    return EnumMember.hydrate(input);
  },
  /**
  * Performs structural validation for EnumMember (required field presence and basic type shape only); it does not enforce business rules.
  */
  validate(input, path = "EnumMember") {
    if (!_vdl2.isRecord(input)) return `${path}: expected object, got ${_vdl2.describeValue(input)}`;
    const record0 = input;
    const fieldPath0_0 = `${path}.position`;
    if (!_vdl2.hasOwn(record0, "position") || record0["position"] === void 0) return `${fieldPath0_0}: required field is missing`;
    {
      const error = Position.validate(record0["position"], fieldPath0_0);
      if (error !== null) return error;
    }
    const fieldPath0_1 = `${path}.name`;
    if (!_vdl2.hasOwn(record0, "name") || record0["name"] === void 0) return `${fieldPath0_1}: required field is missing`;
    if (typeof record0["name"] !== "string") return `${fieldPath0_1}: expected string, got ${_vdl2.describeValue(record0["name"])}`;
    const fieldPath0_2 = `${path}.value`;
    if (!_vdl2.hasOwn(record0, "value") || record0["value"] === void 0) return `${fieldPath0_2}: required field is missing`;
    {
      const error = LiteralValue.validate(record0["value"], fieldPath0_2);
      if (error !== null) return error;
    }
    const fieldPath0_3 = `${path}.doc`;
    if (_vdl2.hasOwn(record0, "doc") && record0["doc"] !== void 0) {
      if (typeof record0["doc"] !== "string") return `${fieldPath0_3}: expected string, got ${_vdl2.describeValue(record0["doc"])}`;
    }
    const fieldPath0_4 = `${path}.annotations`;
    if (!_vdl2.hasOwn(record0, "annotations") || record0["annotations"] === void 0) return `${fieldPath0_4}: required field is missing`;
    if (!Array.isArray(record0["annotations"])) return `${fieldPath0_4}: expected array, got ${_vdl2.describeValue(record0["annotations"])}`;
    for (let index1 = 0; index1 < record0["annotations"].length; index1 += 1) {
      const itemPath1 = `${fieldPath0_4}[${index1}]`;
      {
        const error = Annotation.validate(record0["annotations"][index1], itemPath1);
        if (error !== null) return error;
      }
    }
    return null;
  },
  /**
  * Hydrates a validated EnumMember value into its runtime representation.
  */
  hydrate(input) {
    return _vdl2.withOptional({
      position: Position.hydrate(input.position),
      name: input.name,
      value: LiteralValue.hydrate(input.value),
      annotations: input.annotations.map((item1) => Annotation.hydrate(item1))
    }, "doc", input.doc === void 0 ? void 0 : input.doc);
  }
};
var Field = {
  /**
  * Parses a JSON string into a validated and hydrated Field value.
  */
  parse(json) {
    const input = _vdl2.parseJson(json);
    const error = Field.validate(input);
    if (error !== null) throw new Error(error);
    return Field.hydrate(input);
  },
  /**
  * Performs structural validation for Field (required field presence and basic type shape only); it does not enforce business rules.
  */
  validate(input, path = "Field") {
    if (!_vdl2.isRecord(input)) return `${path}: expected object, got ${_vdl2.describeValue(input)}`;
    const record0 = input;
    const fieldPath0_0 = `${path}.position`;
    if (!_vdl2.hasOwn(record0, "position") || record0["position"] === void 0) return `${fieldPath0_0}: required field is missing`;
    {
      const error = Position.validate(record0["position"], fieldPath0_0);
      if (error !== null) return error;
    }
    const fieldPath0_1 = `${path}.name`;
    if (!_vdl2.hasOwn(record0, "name") || record0["name"] === void 0) return `${fieldPath0_1}: required field is missing`;
    if (typeof record0["name"] !== "string") return `${fieldPath0_1}: expected string, got ${_vdl2.describeValue(record0["name"])}`;
    const fieldPath0_2 = `${path}.doc`;
    if (_vdl2.hasOwn(record0, "doc") && record0["doc"] !== void 0) {
      if (typeof record0["doc"] !== "string") return `${fieldPath0_2}: expected string, got ${_vdl2.describeValue(record0["doc"])}`;
    }
    const fieldPath0_3 = `${path}.optional`;
    if (!_vdl2.hasOwn(record0, "optional") || record0["optional"] === void 0) return `${fieldPath0_3}: required field is missing`;
    if (typeof record0["optional"] !== "boolean") return `${fieldPath0_3}: expected boolean, got ${_vdl2.describeValue(record0["optional"])}`;
    const fieldPath0_4 = `${path}.annotations`;
    if (!_vdl2.hasOwn(record0, "annotations") || record0["annotations"] === void 0) return `${fieldPath0_4}: required field is missing`;
    if (!Array.isArray(record0["annotations"])) return `${fieldPath0_4}: expected array, got ${_vdl2.describeValue(record0["annotations"])}`;
    for (let index1 = 0; index1 < record0["annotations"].length; index1 += 1) {
      const itemPath1 = `${fieldPath0_4}[${index1}]`;
      {
        const error = Annotation.validate(record0["annotations"][index1], itemPath1);
        if (error !== null) return error;
      }
    }
    const fieldPath0_5 = `${path}.typeRef`;
    if (!_vdl2.hasOwn(record0, "typeRef") || record0["typeRef"] === void 0) return `${fieldPath0_5}: required field is missing`;
    {
      const error = TypeRef.validate(record0["typeRef"], fieldPath0_5);
      if (error !== null) return error;
    }
    return null;
  },
  /**
  * Hydrates a validated Field value into its runtime representation.
  */
  hydrate(input) {
    return _vdl2.withOptional({
      position: Position.hydrate(input.position),
      name: input.name,
      optional: input.optional,
      annotations: input.annotations.map((item1) => Annotation.hydrate(item1)),
      typeRef: TypeRef.hydrate(input.typeRef)
    }, "doc", input.doc === void 0 ? void 0 : input.doc);
  }
};
var IrSchema = {
  /**
  * Parses a JSON string into a validated and hydrated IrSchema value.
  */
  parse(json) {
    const input = _vdl2.parseJson(json);
    const error = IrSchema.validate(input);
    if (error !== null) throw new Error(error);
    return IrSchema.hydrate(input);
  },
  /**
  * Performs structural validation for IrSchema (required field presence and basic type shape only); it does not enforce business rules.
  */
  validate(input, path = "IrSchema") {
    if (!_vdl2.isRecord(input)) return `${path}: expected object, got ${_vdl2.describeValue(input)}`;
    const record0 = input;
    const fieldPath0_0 = `${path}.entryPoint`;
    if (!_vdl2.hasOwn(record0, "entryPoint") || record0["entryPoint"] === void 0) return `${fieldPath0_0}: required field is missing`;
    if (typeof record0["entryPoint"] !== "string") return `${fieldPath0_0}: expected string, got ${_vdl2.describeValue(record0["entryPoint"])}`;
    const fieldPath0_1 = `${path}.constants`;
    if (!_vdl2.hasOwn(record0, "constants") || record0["constants"] === void 0) return `${fieldPath0_1}: required field is missing`;
    if (!Array.isArray(record0["constants"])) return `${fieldPath0_1}: expected array, got ${_vdl2.describeValue(record0["constants"])}`;
    for (let index1 = 0; index1 < record0["constants"].length; index1 += 1) {
      const itemPath1 = `${fieldPath0_1}[${index1}]`;
      {
        const error = ConstantDef.validate(record0["constants"][index1], itemPath1);
        if (error !== null) return error;
      }
    }
    const fieldPath0_2 = `${path}.enums`;
    if (!_vdl2.hasOwn(record0, "enums") || record0["enums"] === void 0) return `${fieldPath0_2}: required field is missing`;
    if (!Array.isArray(record0["enums"])) return `${fieldPath0_2}: expected array, got ${_vdl2.describeValue(record0["enums"])}`;
    for (let index1 = 0; index1 < record0["enums"].length; index1 += 1) {
      const itemPath1 = `${fieldPath0_2}[${index1}]`;
      {
        const error = EnumDef.validate(record0["enums"][index1], itemPath1);
        if (error !== null) return error;
      }
    }
    const fieldPath0_3 = `${path}.types`;
    if (!_vdl2.hasOwn(record0, "types") || record0["types"] === void 0) return `${fieldPath0_3}: required field is missing`;
    if (!Array.isArray(record0["types"])) return `${fieldPath0_3}: expected array, got ${_vdl2.describeValue(record0["types"])}`;
    for (let index1 = 0; index1 < record0["types"].length; index1 += 1) {
      const itemPath1 = `${fieldPath0_3}[${index1}]`;
      {
        const error = TypeDef.validate(record0["types"][index1], itemPath1);
        if (error !== null) return error;
      }
    }
    const fieldPath0_4 = `${path}.docs`;
    if (!_vdl2.hasOwn(record0, "docs") || record0["docs"] === void 0) return `${fieldPath0_4}: required field is missing`;
    if (!Array.isArray(record0["docs"])) return `${fieldPath0_4}: expected array, got ${_vdl2.describeValue(record0["docs"])}`;
    for (let index1 = 0; index1 < record0["docs"].length; index1 += 1) {
      const itemPath1 = `${fieldPath0_4}[${index1}]`;
      {
        const error = TopLevelDoc.validate(record0["docs"][index1], itemPath1);
        if (error !== null) return error;
      }
    }
    return null;
  },
  /**
  * Hydrates a validated IrSchema value into its runtime representation.
  */
  hydrate(input) {
    return {
      entryPoint: input.entryPoint,
      constants: input.constants.map((item1) => ConstantDef.hydrate(item1)),
      enums: input.enums.map((item1) => EnumDef.hydrate(item1)),
      types: input.types.map((item1) => TypeDef.hydrate(item1)),
      docs: input.docs.map((item1) => TopLevelDoc.hydrate(item1))
    };
  }
};
var LiteralValue = {
  /**
  * Parses a JSON string into a validated and hydrated LiteralValue value.
  */
  parse(json) {
    const input = _vdl2.parseJson(json);
    const error = LiteralValue.validate(input);
    if (error !== null) throw new Error(error);
    return LiteralValue.hydrate(input);
  },
  /**
  * Performs structural validation for LiteralValue (required field presence and basic type shape only); it does not enforce business rules.
  */
  validate(input, path = "LiteralValue") {
    if (!_vdl2.isRecord(input)) return `${path}: expected object, got ${_vdl2.describeValue(input)}`;
    const record0 = input;
    const fieldPath0_0 = `${path}.position`;
    if (!_vdl2.hasOwn(record0, "position") || record0["position"] === void 0) return `${fieldPath0_0}: required field is missing`;
    {
      const error = Position.validate(record0["position"], fieldPath0_0);
      if (error !== null) return error;
    }
    const fieldPath0_1 = `${path}.kind`;
    if (!_vdl2.hasOwn(record0, "kind") || record0["kind"] === void 0) return `${fieldPath0_1}: required field is missing`;
    {
      const error = LiteralKind.validate(record0["kind"], fieldPath0_1);
      if (error !== null) return error;
    }
    const fieldPath0_2 = `${path}.stringValue`;
    if (_vdl2.hasOwn(record0, "stringValue") && record0["stringValue"] !== void 0) {
      if (typeof record0["stringValue"] !== "string") return `${fieldPath0_2}: expected string, got ${_vdl2.describeValue(record0["stringValue"])}`;
    }
    const fieldPath0_3 = `${path}.intValue`;
    if (_vdl2.hasOwn(record0, "intValue") && record0["intValue"] !== void 0) {
      if (typeof record0["intValue"] !== "number" || !Number.isFinite(record0["intValue"])) return `${fieldPath0_3}: expected number, got ${_vdl2.describeValue(record0["intValue"])}`;
    }
    const fieldPath0_4 = `${path}.floatValue`;
    if (_vdl2.hasOwn(record0, "floatValue") && record0["floatValue"] !== void 0) {
      if (typeof record0["floatValue"] !== "number" || !Number.isFinite(record0["floatValue"])) return `${fieldPath0_4}: expected number, got ${_vdl2.describeValue(record0["floatValue"])}`;
    }
    const fieldPath0_5 = `${path}.boolValue`;
    if (_vdl2.hasOwn(record0, "boolValue") && record0["boolValue"] !== void 0) {
      if (typeof record0["boolValue"] !== "boolean") return `${fieldPath0_5}: expected boolean, got ${_vdl2.describeValue(record0["boolValue"])}`;
    }
    const fieldPath0_6 = `${path}.objectEntries`;
    if (_vdl2.hasOwn(record0, "objectEntries") && record0["objectEntries"] !== void 0) {
      if (!Array.isArray(record0["objectEntries"])) return `${fieldPath0_6}: expected array, got ${_vdl2.describeValue(record0["objectEntries"])}`;
      for (let index1 = 0; index1 < record0["objectEntries"].length; index1 += 1) {
        const itemPath1 = `${fieldPath0_6}[${index1}]`;
        {
          const error = ObjectEntry.validate(record0["objectEntries"][index1], itemPath1);
          if (error !== null) return error;
        }
      }
    }
    const fieldPath0_7 = `${path}.arrayItems`;
    if (_vdl2.hasOwn(record0, "arrayItems") && record0["arrayItems"] !== void 0) {
      if (!Array.isArray(record0["arrayItems"])) return `${fieldPath0_7}: expected array, got ${_vdl2.describeValue(record0["arrayItems"])}`;
      for (let index1 = 0; index1 < record0["arrayItems"].length; index1 += 1) {
        const itemPath1 = `${fieldPath0_7}[${index1}]`;
        {
          const error = LiteralValue.validate(record0["arrayItems"][index1], itemPath1);
          if (error !== null) return error;
        }
      }
    }
    return null;
  },
  /**
  * Hydrates a validated LiteralValue value into its runtime representation.
  */
  hydrate(input) {
    return _vdl2.withOptional(_vdl2.withOptional(_vdl2.withOptional(_vdl2.withOptional(_vdl2.withOptional(_vdl2.withOptional({
      position: Position.hydrate(input.position),
      kind: LiteralKind.hydrate(input.kind)
    }, "stringValue", input.stringValue === void 0 ? void 0 : input.stringValue), "intValue", input.intValue === void 0 ? void 0 : input.intValue), "floatValue", input.floatValue === void 0 ? void 0 : input.floatValue), "boolValue", input.boolValue === void 0 ? void 0 : input.boolValue), "objectEntries", input.objectEntries === void 0 ? void 0 : input.objectEntries.map((item1) => ObjectEntry.hydrate(item1))), "arrayItems", input.arrayItems === void 0 ? void 0 : input.arrayItems.map((item1) => LiteralValue.hydrate(item1)));
  }
};
var ObjectEntry = {
  /**
  * Parses a JSON string into a validated and hydrated ObjectEntry value.
  */
  parse(json) {
    const input = _vdl2.parseJson(json);
    const error = ObjectEntry.validate(input);
    if (error !== null) throw new Error(error);
    return ObjectEntry.hydrate(input);
  },
  /**
  * Performs structural validation for ObjectEntry (required field presence and basic type shape only); it does not enforce business rules.
  */
  validate(input, path = "ObjectEntry") {
    if (!_vdl2.isRecord(input)) return `${path}: expected object, got ${_vdl2.describeValue(input)}`;
    const record0 = input;
    const fieldPath0_0 = `${path}.position`;
    if (!_vdl2.hasOwn(record0, "position") || record0["position"] === void 0) return `${fieldPath0_0}: required field is missing`;
    {
      const error = Position.validate(record0["position"], fieldPath0_0);
      if (error !== null) return error;
    }
    const fieldPath0_1 = `${path}.key`;
    if (!_vdl2.hasOwn(record0, "key") || record0["key"] === void 0) return `${fieldPath0_1}: required field is missing`;
    if (typeof record0["key"] !== "string") return `${fieldPath0_1}: expected string, got ${_vdl2.describeValue(record0["key"])}`;
    const fieldPath0_2 = `${path}.value`;
    if (!_vdl2.hasOwn(record0, "value") || record0["value"] === void 0) return `${fieldPath0_2}: required field is missing`;
    {
      const error = LiteralValue.validate(record0["value"], fieldPath0_2);
      if (error !== null) return error;
    }
    return null;
  },
  /**
  * Hydrates a validated ObjectEntry value into its runtime representation.
  */
  hydrate(input) {
    return {
      position: Position.hydrate(input.position),
      key: input.key,
      value: LiteralValue.hydrate(input.value)
    };
  }
};
var Position = {
  /**
  * Parses a JSON string into a validated and hydrated Position value.
  */
  parse(json) {
    const input = _vdl2.parseJson(json);
    const error = Position.validate(input);
    if (error !== null) throw new Error(error);
    return Position.hydrate(input);
  },
  /**
  * Performs structural validation for Position (required field presence and basic type shape only); it does not enforce business rules.
  */
  validate(input, path = "Position") {
    if (!_vdl2.isRecord(input)) return `${path}: expected object, got ${_vdl2.describeValue(input)}`;
    const record0 = input;
    const fieldPath0_0 = `${path}.file`;
    if (!_vdl2.hasOwn(record0, "file") || record0["file"] === void 0) return `${fieldPath0_0}: required field is missing`;
    if (typeof record0["file"] !== "string") return `${fieldPath0_0}: expected string, got ${_vdl2.describeValue(record0["file"])}`;
    const fieldPath0_1 = `${path}.line`;
    if (!_vdl2.hasOwn(record0, "line") || record0["line"] === void 0) return `${fieldPath0_1}: required field is missing`;
    if (typeof record0["line"] !== "number" || !Number.isFinite(record0["line"])) return `${fieldPath0_1}: expected number, got ${_vdl2.describeValue(record0["line"])}`;
    const fieldPath0_2 = `${path}.column`;
    if (!_vdl2.hasOwn(record0, "column") || record0["column"] === void 0) return `${fieldPath0_2}: required field is missing`;
    if (typeof record0["column"] !== "number" || !Number.isFinite(record0["column"])) return `${fieldPath0_2}: expected number, got ${_vdl2.describeValue(record0["column"])}`;
    return null;
  },
  /**
  * Hydrates a validated Position value into its runtime representation.
  */
  hydrate(input) {
    return {
      file: input.file,
      line: input.line,
      column: input.column
    };
  }
};
var TopLevelDoc = {
  /**
  * Parses a JSON string into a validated and hydrated TopLevelDoc value.
  */
  parse(json) {
    const input = _vdl2.parseJson(json);
    const error = TopLevelDoc.validate(input);
    if (error !== null) throw new Error(error);
    return TopLevelDoc.hydrate(input);
  },
  /**
  * Performs structural validation for TopLevelDoc (required field presence and basic type shape only); it does not enforce business rules.
  */
  validate(input, path = "TopLevelDoc") {
    if (!_vdl2.isRecord(input)) return `${path}: expected object, got ${_vdl2.describeValue(input)}`;
    const record0 = input;
    const fieldPath0_0 = `${path}.position`;
    if (!_vdl2.hasOwn(record0, "position") || record0["position"] === void 0) return `${fieldPath0_0}: required field is missing`;
    {
      const error = Position.validate(record0["position"], fieldPath0_0);
      if (error !== null) return error;
    }
    const fieldPath0_1 = `${path}.content`;
    if (!_vdl2.hasOwn(record0, "content") || record0["content"] === void 0) return `${fieldPath0_1}: required field is missing`;
    if (typeof record0["content"] !== "string") return `${fieldPath0_1}: expected string, got ${_vdl2.describeValue(record0["content"])}`;
    return null;
  },
  /**
  * Hydrates a validated TopLevelDoc value into its runtime representation.
  */
  hydrate(input) {
    return {
      position: Position.hydrate(input.position),
      content: input.content
    };
  }
};
var TypeDef = {
  /**
  * Parses a JSON string into a validated and hydrated TypeDef value.
  */
  parse(json) {
    const input = _vdl2.parseJson(json);
    const error = TypeDef.validate(input);
    if (error !== null) throw new Error(error);
    return TypeDef.hydrate(input);
  },
  /**
  * Performs structural validation for TypeDef (required field presence and basic type shape only); it does not enforce business rules.
  */
  validate(input, path = "TypeDef") {
    if (!_vdl2.isRecord(input)) return `${path}: expected object, got ${_vdl2.describeValue(input)}`;
    const record0 = input;
    const fieldPath0_0 = `${path}.position`;
    if (!_vdl2.hasOwn(record0, "position") || record0["position"] === void 0) return `${fieldPath0_0}: required field is missing`;
    {
      const error = Position.validate(record0["position"], fieldPath0_0);
      if (error !== null) return error;
    }
    const fieldPath0_1 = `${path}.name`;
    if (!_vdl2.hasOwn(record0, "name") || record0["name"] === void 0) return `${fieldPath0_1}: required field is missing`;
    if (typeof record0["name"] !== "string") return `${fieldPath0_1}: expected string, got ${_vdl2.describeValue(record0["name"])}`;
    const fieldPath0_2 = `${path}.doc`;
    if (_vdl2.hasOwn(record0, "doc") && record0["doc"] !== void 0) {
      if (typeof record0["doc"] !== "string") return `${fieldPath0_2}: expected string, got ${_vdl2.describeValue(record0["doc"])}`;
    }
    const fieldPath0_3 = `${path}.annotations`;
    if (!_vdl2.hasOwn(record0, "annotations") || record0["annotations"] === void 0) return `${fieldPath0_3}: required field is missing`;
    if (!Array.isArray(record0["annotations"])) return `${fieldPath0_3}: expected array, got ${_vdl2.describeValue(record0["annotations"])}`;
    for (let index1 = 0; index1 < record0["annotations"].length; index1 += 1) {
      const itemPath1 = `${fieldPath0_3}[${index1}]`;
      {
        const error = Annotation.validate(record0["annotations"][index1], itemPath1);
        if (error !== null) return error;
      }
    }
    const fieldPath0_4 = `${path}.typeRef`;
    if (!_vdl2.hasOwn(record0, "typeRef") || record0["typeRef"] === void 0) return `${fieldPath0_4}: required field is missing`;
    {
      const error = TypeRef.validate(record0["typeRef"], fieldPath0_4);
      if (error !== null) return error;
    }
    return null;
  },
  /**
  * Hydrates a validated TypeDef value into its runtime representation.
  */
  hydrate(input) {
    return _vdl2.withOptional({
      position: Position.hydrate(input.position),
      name: input.name,
      annotations: input.annotations.map((item1) => Annotation.hydrate(item1)),
      typeRef: TypeRef.hydrate(input.typeRef)
    }, "doc", input.doc === void 0 ? void 0 : input.doc);
  }
};
var TypeRef = {
  /**
  * Parses a JSON string into a validated and hydrated TypeRef value.
  */
  parse(json) {
    const input = _vdl2.parseJson(json);
    const error = TypeRef.validate(input);
    if (error !== null) throw new Error(error);
    return TypeRef.hydrate(input);
  },
  /**
  * Performs structural validation for TypeRef (required field presence and basic type shape only); it does not enforce business rules.
  */
  validate(input, path = "TypeRef") {
    if (!_vdl2.isRecord(input)) return `${path}: expected object, got ${_vdl2.describeValue(input)}`;
    const record0 = input;
    const fieldPath0_0 = `${path}.kind`;
    if (!_vdl2.hasOwn(record0, "kind") || record0["kind"] === void 0) return `${fieldPath0_0}: required field is missing`;
    {
      const error = TypeKind.validate(record0["kind"], fieldPath0_0);
      if (error !== null) return error;
    }
    const fieldPath0_1 = `${path}.primitiveName`;
    if (_vdl2.hasOwn(record0, "primitiveName") && record0["primitiveName"] !== void 0) {
      const error = PrimitiveType.validate(record0["primitiveName"], fieldPath0_1);
      if (error !== null) return error;
    }
    const fieldPath0_2 = `${path}.typeName`;
    if (_vdl2.hasOwn(record0, "typeName") && record0["typeName"] !== void 0) {
      if (typeof record0["typeName"] !== "string") return `${fieldPath0_2}: expected string, got ${_vdl2.describeValue(record0["typeName"])}`;
    }
    const fieldPath0_3 = `${path}.enumName`;
    if (_vdl2.hasOwn(record0, "enumName") && record0["enumName"] !== void 0) {
      if (typeof record0["enumName"] !== "string") return `${fieldPath0_3}: expected string, got ${_vdl2.describeValue(record0["enumName"])}`;
    }
    const fieldPath0_4 = `${path}.enumType`;
    if (_vdl2.hasOwn(record0, "enumType") && record0["enumType"] !== void 0) {
      const error = EnumValueType.validate(record0["enumType"], fieldPath0_4);
      if (error !== null) return error;
    }
    const fieldPath0_5 = `${path}.arrayType`;
    if (_vdl2.hasOwn(record0, "arrayType") && record0["arrayType"] !== void 0) {
      const error = TypeRef.validate(record0["arrayType"], fieldPath0_5);
      if (error !== null) return error;
    }
    const fieldPath0_6 = `${path}.arrayDims`;
    if (_vdl2.hasOwn(record0, "arrayDims") && record0["arrayDims"] !== void 0) {
      if (typeof record0["arrayDims"] !== "number" || !Number.isFinite(record0["arrayDims"])) return `${fieldPath0_6}: expected number, got ${_vdl2.describeValue(record0["arrayDims"])}`;
    }
    const fieldPath0_7 = `${path}.mapType`;
    if (_vdl2.hasOwn(record0, "mapType") && record0["mapType"] !== void 0) {
      const error = TypeRef.validate(record0["mapType"], fieldPath0_7);
      if (error !== null) return error;
    }
    const fieldPath0_8 = `${path}.objectFields`;
    if (_vdl2.hasOwn(record0, "objectFields") && record0["objectFields"] !== void 0) {
      if (!Array.isArray(record0["objectFields"])) return `${fieldPath0_8}: expected array, got ${_vdl2.describeValue(record0["objectFields"])}`;
      for (let index1 = 0; index1 < record0["objectFields"].length; index1 += 1) {
        const itemPath1 = `${fieldPath0_8}[${index1}]`;
        {
          const error = Field.validate(record0["objectFields"][index1], itemPath1);
          if (error !== null) return error;
        }
      }
    }
    return null;
  },
  /**
  * Hydrates a validated TypeRef value into its runtime representation.
  */
  hydrate(input) {
    return _vdl2.withOptional(_vdl2.withOptional(_vdl2.withOptional(_vdl2.withOptional(_vdl2.withOptional(_vdl2.withOptional(_vdl2.withOptional(_vdl2.withOptional({ kind: TypeKind.hydrate(input.kind) }, "primitiveName", input.primitiveName === void 0 ? void 0 : PrimitiveType.hydrate(input.primitiveName)), "typeName", input.typeName === void 0 ? void 0 : input.typeName), "enumName", input.enumName === void 0 ? void 0 : input.enumName), "enumType", input.enumType === void 0 ? void 0 : EnumValueType.hydrate(input.enumType)), "arrayType", input.arrayType === void 0 ? void 0 : TypeRef.hydrate(input.arrayType)), "arrayDims", input.arrayDims === void 0 ? void 0 : input.arrayDims), "mapType", input.mapType === void 0 ? void 0 : TypeRef.hydrate(input.mapType)), "objectFields", input.objectFields === void 0 ? void 0 : input.objectFields.map((item1) => Field.hydrate(item1)));
  }
};
var _vdl2 = {
  /**
  * Parses JSON text and wraps syntax failures in a stable generated error message.
  */
  parseJson(json) {
    try {
      return JSON.parse(json);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      throw new Error(`Invalid JSON input: ${message}`);
    }
  },
  /**
  * Returns own enumerable entries from a record in insertion order.
  */
  recordEntries(record) {
    const entries = [];
    for (const key in record) if (Object.prototype.hasOwnProperty.call(record, key)) {
      const value = record[key];
      entries.push([key, value]);
    }
    return entries;
  },
  /**
  * Creates a new record by mapping every own enumerable value.
  */
  mapRecord(record, mapValue) {
    const output = {};
    for (const key in record) if (Object.prototype.hasOwnProperty.call(record, key)) {
      const value = record[key];
      output[key] = mapValue(value);
    }
    return output;
  },
  /**
  * Adds an optional property only when the value is defined.
  */
  withOptional(record, key, value) {
    const mutable = record;
    if (value !== void 0) mutable[key] = value;
    return record;
  },
  /**
  * Checks whether a value can be validated as a plain object record.
  */
  isRecord(value) {
    return typeof value === "object" && value !== null && !Array.isArray(value) && !(value instanceof Date);
  },
  /**
  * Checks whether a record defines a property directly on the current object.
  */
  hasOwn(record, key) {
    return Object.prototype.hasOwnProperty.call(record, key);
  },
  /**
  * Describes an input value using the categories reported by generated validation errors.
  */
  describeValue(value) {
    if (value === null) return "null";
    if (Array.isArray(value)) return "array";
    if (value instanceof Date) return "Date";
    return typeof value;
  },
  /**
  * Checks whether an input can be hydrated into a valid Date instance.
  */
  isValidDateInput(value) {
    if (value instanceof Date) return !Number.isNaN(value.getTime());
    if (typeof value !== "string") return false;
    return !Number.isNaN(new Date(value).getTime());
  },
  /**
  * Hydrates a string or Date input into a fresh Date instance.
  */
  hydrateDateInput(value) {
    return value instanceof Date ? new Date(value.getTime()) : new Date(value);
  }
};

// node_modules/@varavel/vdl-plugin-sdk/dist/_virtual/_@oxc-project_runtime@0.154.0/helpers/esm/typeof.js
function _typeof(o) {
  "@babel/helpers - typeof";
  return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
    return typeof o2;
  } : function(o2) {
    return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
  }, _typeof(o);
}
__name(_typeof, "_typeof");

// node_modules/@varavel/vdl-plugin-sdk/dist/_virtual/_@oxc-project_runtime@0.154.0/helpers/esm/toPrimitive.js
function toPrimitive(t, r) {
  if ("object" != _typeof(t) || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (void 0 !== e) {
    var i = e.call(t, r || "default");
    if ("object" != _typeof(i)) return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return ("string" === r ? String : Number)(t);
}
__name(toPrimitive, "toPrimitive");

// node_modules/@varavel/vdl-plugin-sdk/dist/_virtual/_@oxc-project_runtime@0.154.0/helpers/esm/toPropertyKey.js
function toPropertyKey(t) {
  var i = toPrimitive(t, "string");
  return "symbol" == _typeof(i) ? i : i + "";
}
__name(toPropertyKey, "toPropertyKey");

// node_modules/@varavel/vdl-plugin-sdk/dist/_virtual/_@oxc-project_runtime@0.154.0/helpers/esm/defineProperty.js
function _defineProperty(e, r, t) {
  return (r = toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
    value: t,
    enumerable: true,
    configurable: true,
    writable: true
  }) : e[r] = t, e;
}
__name(_defineProperty, "_defineProperty");

// node_modules/@varavel/vdl-plugin-sdk/dist/_virtual/_@oxc-project_runtime@0.154.0/helpers/esm/objectSpread2.js
function ownKeys(e, r) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    r && (o = o.filter(function(r2) {
      return Object.getOwnPropertyDescriptor(e, r2).enumerable;
    })), t.push.apply(t, o);
  }
  return t;
}
__name(ownKeys, "ownKeys");
function _objectSpread2(e) {
  for (var r = 1; r < arguments.length; r++) {
    var t = null != arguments[r] ? arguments[r] : {};
    r % 2 ? ownKeys(Object(t), true).forEach(function(r2) {
      _defineProperty(e, r2, t[r2]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r2) {
      Object.defineProperty(e, r2, Object.getOwnPropertyDescriptor(t, r2));
    });
  }
  return e;
}
__name(_objectSpread2, "_objectSpread2");

// node_modules/@varavel/vdl-plugin-sdk/dist/utils/rpc/assert-valid-ir-for-http-rpc.js
var HTTP_RPC_ANNOTATION_NAME = "httpRpc";
var PROC_ANNOTATION_NAME = "proc";
function assertValidIrForHttpRpc(ir) {
  const rpcTypes = ir.types.filter((typeDef) => {
    return hasAnnotation(typeDef.annotations, HTTP_RPC_ANNOTATION_NAME);
  });
  for (const rpcType of rpcTypes) assertValidHttpRpcType(rpcType);
}
__name(assertValidIrForHttpRpc, "assertValidIrForHttpRpc");
function assertValidHttpRpcType(typeDef) {
  var _typeDef$typeRef$obje;
  const rpcAnnotation = findAnnotation(typeDef.annotations, HTTP_RPC_ANNOTATION_NAME);
  if ((rpcAnnotation === null || rpcAnnotation === void 0 ? void 0 : rpcAnnotation.argument) !== void 0) fail(`Type ${JSON.stringify(typeDef.name)} annotation @httpRpc must not have arguments.`, rpcAnnotation.position);
  assert(typeDef.typeRef.kind === "object", `Type ${JSON.stringify(typeDef.name)} is annotated with @httpRpc and must be an object type.`, typeDef.position);
  const fields = (_typeDef$typeRef$obje = typeDef.typeRef.objectFields) !== null && _typeDef$typeRef$obje !== void 0 ? _typeDef$typeRef$obje : [];
  for (const field of fields) assertValidHttpRpcOperationField(typeDef, field);
}
__name(assertValidHttpRpcType, "assertValidHttpRpcType");
function assertValidHttpRpcOperationField(rpcType, field) {
  const procAnnotation = findAnnotation(field.annotations, PROC_ANNOTATION_NAME);
  if (!procAnnotation) return;
  if (procAnnotation.argument !== void 0) fail(`Field ${JSON.stringify(`${rpcType.name}.${field.name}`)} annotation @proc must not have arguments.`, procAnnotation.position);
  assert(field.typeRef.kind === "object", `Field ${JSON.stringify(`${rpcType.name}.${field.name}`)} is annotated with @proc and must be an inline object type.`, field.position);
  const inputField = findFieldByName(field.typeRef.objectFields, "input");
  const outputField = findFieldByName(field.typeRef.objectFields, "output");
  if (inputField && inputField.typeRef.kind !== "object") fail(`Field "input" in operation ${JSON.stringify(`${rpcType.name}.${field.name}`)} must be an inline object type when present.`, withFallbackFile(inputField.position, field.position));
  if (outputField && outputField.typeRef.kind !== "object") fail(`Field "output" in operation ${JSON.stringify(`${rpcType.name}.${field.name}`)} must be an inline object type when present.`, withFallbackFile(outputField.position, field.position));
}
__name(assertValidHttpRpcOperationField, "assertValidHttpRpcOperationField");
function hasAnnotation(annotations, name) {
  return annotations.some((annotation) => annotation.name === name);
}
__name(hasAnnotation, "hasAnnotation");
function findAnnotation(annotations, name) {
  return annotations.find((annotation) => annotation.name === name);
}
__name(findAnnotation, "findAnnotation");
function findFieldByName(fields, name) {
  return fields === null || fields === void 0 ? void 0 : fields.find((field) => field.name === name);
}
__name(findFieldByName, "findFieldByName");
function withFallbackFile(primary, fallback) {
  if (primary.file.length > 0 || fallback.file.length === 0) return primary;
  return _objectSpread2(_objectSpread2({}, primary), {}, { file: fallback.file });
}
__name(withFallbackFile, "withFallbackFile");

// node_modules/@varavel/vdl-plugin-sdk/dist/utils/strings/words.js
var ACRONYM_TO_CAPITALIZED_WORD_BOUNDARY_RE = /([A-Z]+)([A-Z][a-z])/g;
var LOWERCASE_OR_DIGIT_TO_UPPERCASE_BOUNDARY_RE = /([a-z0-9])([A-Z])/g;
var NON_ALPHANUMERIC_SEQUENCE_RE = /[^A-Za-z0-9]+/g;
var WHITESPACE_SEQUENCE_RE = /\s+/;
function words(str) {
  const normalized = str.replace(ACRONYM_TO_CAPITALIZED_WORD_BOUNDARY_RE, "$1 $2").replace(LOWERCASE_OR_DIGIT_TO_UPPERCASE_BOUNDARY_RE, "$1 $2").replace(NON_ALPHANUMERIC_SEQUENCE_RE, " ").trim();
  return normalized.length === 0 ? [] : normalized.split(WHITESPACE_SEQUENCE_RE);
}
__name(words, "words");

// node_modules/@varavel/vdl-plugin-sdk/dist/utils/strings/pascal-case.js
function capitalize(word) {
  return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
}
__name(capitalize, "capitalize");
function pascalCase(str) {
  return words(str).map(capitalize).join("");
}
__name(pascalCase, "pascalCase");

// node_modules/@varavel/vdl-plugin-sdk/dist/node_modules/dedent/dist/dedent.js
function ownKeys2(object, enumerableOnly) {
  var keys = Object.keys(object);
  if (Object.getOwnPropertySymbols) {
    var symbols = Object.getOwnPropertySymbols(object);
    enumerableOnly && (symbols = symbols.filter(function(sym) {
      return Object.getOwnPropertyDescriptor(object, sym).enumerable;
    })), keys.push.apply(keys, symbols);
  }
  return keys;
}
__name(ownKeys2, "ownKeys");
function _objectSpread(target) {
  for (var i = 1; i < arguments.length; i++) {
    var source = null != arguments[i] ? arguments[i] : {};
    i % 2 ? ownKeys2(Object(source), true).forEach(function(key) {
      _defineProperty2(target, key, source[key]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)) : ownKeys2(Object(source)).forEach(function(key) {
      Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key));
    });
  }
  return target;
}
__name(_objectSpread, "_objectSpread");
function _defineProperty2(obj, key, value) {
  key = _toPropertyKey(key);
  if (key in obj) Object.defineProperty(obj, key, {
    value,
    enumerable: true,
    configurable: true,
    writable: true
  });
  else obj[key] = value;
  return obj;
}
__name(_defineProperty2, "_defineProperty");
function _toPropertyKey(arg) {
  var key = _toPrimitive(arg, "string");
  return typeof key === "symbol" ? key : String(key);
}
__name(_toPropertyKey, "_toPropertyKey");
function _toPrimitive(input, hint) {
  if (typeof input !== "object" || input === null) return input;
  var prim = input[Symbol.toPrimitive];
  if (prim !== void 0) {
    var res = prim.call(input, hint || "default");
    if (typeof res !== "object") return res;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (hint === "string" ? String : Number)(input);
}
__name(_toPrimitive, "_toPrimitive");
var dedent = createDedent({});
function createDedent(options) {
  dedent3.withOptions = (newOptions) => createDedent(_objectSpread(_objectSpread({}, options), newOptions));
  return dedent3;
  function dedent3(strings, ...values) {
    const raw = typeof strings === "string" ? [strings] : strings.raw;
    const { alignValues = false, escapeSpecialCharacters = Array.isArray(strings), trimWhitespace = true } = options;
    let result = "";
    for (let i = 0; i < raw.length; i++) {
      let next = raw[i];
      if (escapeSpecialCharacters) next = next.replace(/\\\n[ \t]*/g, "").replace(/\\`/g, "`").replace(/\\\$/g, "$").replace(/\\\{/g, "{");
      result += next;
      if (i < values.length) {
        const value = alignValues ? alignValue(values[i], result) : values[i];
        result += value;
      }
    }
    const lines = result.split("\n");
    let mindent = null;
    for (const l of lines) {
      const m = l.match(/^(\s+)\S+/);
      if (m) {
        const indent = m[1].length;
        if (!mindent) mindent = indent;
        else mindent = Math.min(mindent, indent);
      }
    }
    if (mindent !== null) {
      const m = mindent;
      result = lines.map((l) => l[0] === " " || l[0] === "	" ? l.slice(m) : l).join("\n");
    }
    if (trimWhitespace) result = result.trim();
    if (escapeSpecialCharacters) result = result.replace(/\\n/g, "\n").replace(/\\t/g, "	").replace(/\\r/g, "\r").replace(/\\v/g, "\v").replace(/\\b/g, "\b").replace(/\\f/g, "\f").replace(/\\0/g, "\0").replace(/\\x([\da-fA-F]{2})/g, (_, h) => String.fromCharCode(parseInt(h, 16))).replace(/\\u\{([\da-fA-F]{1,6})\}/g, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/\\u([\da-fA-F]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16)));
    if (typeof Bun !== "undefined") result = result.replace(/\\u(?:\{([\da-fA-F]{1,6})\}|([\da-fA-F]{4}))/g, (_, braced, unbraced) => {
      var _ref;
      const hex = (_ref = braced !== null && braced !== void 0 ? braced : unbraced) !== null && _ref !== void 0 ? _ref : "";
      return String.fromCodePoint(parseInt(hex, 16));
    });
    return result;
  }
  __name(dedent3, "dedent");
}
__name(createDedent, "createDedent");
function alignValue(value, precedingText) {
  if (typeof value !== "string" || !value.includes("\n")) return value;
  const indentMatch = precedingText.slice(precedingText.lastIndexOf("\n") + 1).match(/^(\s+)/);
  if (indentMatch) {
    const indent = indentMatch[1];
    return value.replace(/\n/g, `
${indent}`);
  }
  return value;
}
__name(alignValue, "alignValue");

// node_modules/@varavel/vdl-plugin-sdk/dist/utils/strings/dedent.js
function dedent2(input) {
  return dedent(input);
}
__name(dedent2, "dedent");

// node_modules/@varavel/vdl-plugin-sdk/dist/utils/strings/snake_case.js
function snakeCase(str, upperCase = false) {
  return words(str).map((part) => upperCase ? part.toUpperCase() : part.toLowerCase()).join("_");
}
__name(snakeCase, "snakeCase");

// node_modules/@varavel/vdl-plugin-sdk/dist/utils/ir/get-annotation.js
function getAnnotation(annotations, name) {
  if (!annotations) return void 0;
  return annotations.find((anno) => anno.name === name);
}
__name(getAnnotation, "getAnnotation");

// node_modules/@varavel/vdl-plugin-sdk/dist/utils/ir/get-annotation-arg.js
function getAnnotationArg(annotations, name) {
  const anno = getAnnotation(annotations, name);
  return anno === null || anno === void 0 ? void 0 : anno.argument;
}
__name(getAnnotationArg, "getAnnotationArg");

// node_modules/@varavel/vdl-plugin-sdk/dist/utils/deprecations/get-deprecation-message.js
function getDeprecationMessage(annotations) {
  const argument = getAnnotationArg(annotations, "deprecated");
  if ((argument === null || argument === void 0 ? void 0 : argument.kind) !== "string") return;
  return argument.stringValue;
}
__name(getDeprecationMessage, "getDeprecationMessage");

// node_modules/@varavel/vdl-plugin-sdk/dist/utils/deprecations/is-deprecated.js
function isDeprecated(annotations) {
  return getAnnotation(annotations, "deprecated") !== void 0;
}
__name(isDeprecated, "isDeprecated");

// src/shared/comments.ts
var DEFAULT_DEPRECATED_MESSAGE = "This symbol is deprecated and should not be used in new code.";
function buildPythonCommentLines(options) {
  var _a2, _b, _c;
  const lines = ((_b = (_a2 = options.doc) != null ? _a2 : options.fallback) != null ? _b : "").split("\n");
  if (isDeprecated(options.annotations)) {
    lines.push(
      `Deprecated: ${(_c = getDeprecationMessage(options.annotations)) != null ? _c : DEFAULT_DEPRECATED_MESSAGE}`
    );
  }
  return lines.map((line) => line.replace(/\s+$/u, "")).filter((line, index, all) => !(index === all.length - 1 && line === "")).map((line) => line ? `# ${line}` : "#");
}
__name(buildPythonCommentLines, "buildPythonCommentLines");

// src/shared/python-literals.ts
function renderPythonLiteral(value) {
  if (value === null || value === void 0) return "None";
  if (typeof value === "boolean") return value ? "True" : "False";
  if (typeof value === "number") return String(value);
  if (typeof value === "string") return JSON.stringify(value);
  if (Array.isArray(value)) {
    return `[${value.map((item) => renderPythonLiteral(item)).join(", ")}]`;
  }
  if (typeof value === "object") {
    const record = value;
    const entries = Object.keys(record).map(
      (key) => `${JSON.stringify(key)}: ${renderPythonLiteral(record[key])}`
    );
    return `{${entries.join(", ")}}`;
  }
  return JSON.stringify(String(value));
}
__name(renderPythonLiteral, "renderPythonLiteral");

// node_modules/@varavel/vdl-plugin-sdk/dist/utils/ir/unwrap-literal.js
function unwrapLiteral(value) {
  return unwrapLiteralValue(value);
}
__name(unwrapLiteral, "unwrapLiteral");
function unwrapLiteralValue(value) {
  switch (value.kind) {
    case "string":
      return value.stringValue;
    case "int":
      return value.intValue;
    case "float":
      return value.floatValue;
    case "bool":
      return value.boolValue;
    case "object": {
      var _value$objectEntries;
      const resolvedObject = {};
      const entries = (_value$objectEntries = value.objectEntries) !== null && _value$objectEntries !== void 0 ? _value$objectEntries : [];
      for (const entry of entries) resolvedObject[entry.key] = unwrapLiteralValue(entry.value);
      return resolvedObject;
    }
    case "array":
      var _value$arrayItems;
      return ((_value$arrayItems = value.arrayItems) !== null && _value$arrayItems !== void 0 ? _value$arrayItems : []).map((item) => unwrapLiteralValue(item));
    default:
      return null;
  }
}
__name(unwrapLiteralValue, "unwrapLiteralValue");

// node_modules/@varavel/vdl-plugin-sdk/dist/utils/ir/hoist-anonymous-types.js
function hoistAnonymousTypes(schema, nameFn) {
  const output = IrSchema.hydrate(schema);
  const usedNames = new Set(output.types.map((typeDef) => typeDef.name));
  const flatTypes = [];
  for (const typeDef of output.types) {
    const hoisted = [];
    typeDef.typeRef = visitTypeRef(typeDef.typeRef, [typeDef.name], typeDef.name, typeDef.position, hoisted, usedNames, nameFn, false);
    flatTypes.push(typeDef, ...hoisted);
  }
  output.types = flatTypes;
  return output;
}
__name(hoistAnonymousTypes, "hoistAnonymousTypes");
function visitField(field, parts, parentName, hoisted, usedNames, nameFn) {
  field.typeRef = visitTypeRef(field.typeRef, [...parts, field.name], parentName, field.position, hoisted, usedNames, nameFn, true);
  return field;
}
__name(visitField, "visitField");
function visitTypeRef(typeRef, parts, parentName, position, hoisted, usedNames, nameFn, shouldHoistObject) {
  switch (typeRef.kind) {
    case "array":
      if (typeRef.arrayType) typeRef.arrayType = visitTypeRef(typeRef.arrayType, [...parts, "Item"], parentName, position, hoisted, usedNames, nameFn, true);
      return typeRef;
    case "map":
      if (typeRef.mapType) typeRef.mapType = visitTypeRef(typeRef.mapType, [...parts, "Value"], parentName, position, hoisted, usedNames, nameFn, true);
      return typeRef;
    case "object":
      var _typeRef$objectFields;
      if (shouldHoistObject) return hoistObject(typeRef, parts, parentName, position, hoisted, usedNames, nameFn);
      typeRef.objectFields = (_typeRef$objectFields = typeRef.objectFields) === null || _typeRef$objectFields === void 0 ? void 0 : _typeRef$objectFields.map((field) => visitField(field, parts, parentName, hoisted, usedNames, nameFn));
      return typeRef;
    default:
      return typeRef;
  }
}
__name(visitTypeRef, "visitTypeRef");
function hoistObject(typeRef, parts, parentName, position, hoisted, usedNames, nameFn) {
  var _nameFn, _typeRef$objectFields2;
  const defaultName = pascalCase(parts.join(" "));
  const baseName = ((_nameFn = nameFn === null || nameFn === void 0 ? void 0 : nameFn({
    parts: [...parts],
    parentName,
    defaultName
  })) !== null && _nameFn !== void 0 ? _nameFn : defaultName).trim();
  if (baseName === "") throw new Error(`hoistAnonymousTypes could not generate a name for '${parts.join(".")}'.`);
  const name = makeUniqueName(baseName, usedNames);
  const generated = {
    position: copyPosition(position),
    name,
    annotations: [],
    typeRef: {
      kind: "object",
      objectFields: []
    }
  };
  hoisted.push(generated);
  generated.typeRef.objectFields = (_typeRef$objectFields2 = typeRef.objectFields) === null || _typeRef$objectFields2 === void 0 ? void 0 : _typeRef$objectFields2.map((field) => visitField(field, parts, name, hoisted, usedNames, nameFn));
  return {
    kind: "type",
    typeName: name
  };
}
__name(hoistObject, "hoistObject");
function makeUniqueName(baseName, usedNames) {
  if (!usedNames.has(baseName)) {
    usedNames.add(baseName);
    return baseName;
  }
  let index = 2;
  let name = `${baseName}${index}`;
  while (usedNames.has(name)) {
    index += 1;
    name = `${baseName}${index}`;
  }
  usedNames.add(name);
  return name;
}
__name(makeUniqueName, "makeUniqueName");
function copyPosition(position) {
  return {
    file: position.file,
    line: position.line,
    column: position.column
  };
}
__name(copyPosition, "copyPosition");

// src/stages/emit/files/shared/catalog.ts
function renderCatalogSource(context) {
  const lines = [];
  lines.push(
    "# ---------------------------------------------------------------------------"
  );
  lines.push("# RPC Catalog");
  lines.push(
    "# ---------------------------------------------------------------------------"
  );
  lines.push("");
  lines.push("VDL_PROCS: tuple[ProcDefinition, ...] = (");
  for (const proc of context.procs) {
    const annotations = proc.annotations.map((annotation) => {
      const argument = annotation.argument ? `, argument=${renderPythonLiteral(unwrapLiteral(annotation.argument))}` : "";
      return `Annotation(name=${renderPythonLiteral(annotation.name)}${argument})`;
    }).join(", ");
    lines.push("    ProcDefinition(");
    lines.push(`        rpc_name=${renderPythonLiteral(proc.rpcName)},`);
    lines.push(`        rpc_route=${renderPythonLiteral(proc.rpcRoute)},`);
    lines.push(`        name=${renderPythonLiteral(proc.name)},`);
    lines.push(`        path=${renderPythonLiteral(proc.path)},`);
    lines.push(`        has_input=${proc.inputTypeName ? "True" : "False"},`);
    lines.push(`        has_output=${proc.outputTypeName ? "True" : "False"},`);
    lines.push(
      `        annotations=${annotations ? `(${annotations},)` : "()"},`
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
        `        ${renderPythonLiteral(proc.name)}: ${renderPythonLiteral(proc.path)},`
      );
    }
    lines.push("    },");
  }
  lines.push("}");
  return lines.join("\n");
}
__name(renderCatalogSource, "renderCatalogSource");

// src/stages/emit/files/client/runtime.ts
function renderCoreSource() {
  return CORE_SOURCE.trim();
}
__name(renderCoreSource, "renderCoreSource");
function renderSyncRuntimeSource() {
  return SYNC_RUNTIME_SOURCE.trim();
}
__name(renderSyncRuntimeSource, "renderSyncRuntimeSource");
function renderAsyncRuntimeSource() {
  return ASYNC_RUNTIME_SOURCE.trim();
}
__name(renderAsyncRuntimeSource, "renderAsyncRuntimeSource");
var CORE_SOURCE = dedent2(
  /* python */
  `
  # ---------------------------------------------------------------------------
  # Core types
  # ---------------------------------------------------------------------------

  _T = TypeVar("_T")

  DEFAULT_MAX_RESPONSE_BODY_BYTES = 4 * 1024 * 1024


  @dataclass(frozen=True)
  class Annotation:
      """Procedure annotation metadata preserved from the VDL schema."""

      name: str
      argument: Any = None


  @dataclass(frozen=True)
  class ProcDefinition:
      """Runtime description of a generated procedure."""

      rpc_name: str
      rpc_route: str
      name: str
      path: str
      has_input: bool
      has_output: bool
      annotations: tuple[Annotation, ...] = ()


  def _clone_proc(proc: ProcDefinition) -> ProcDefinition:
      """Returns an isolated copy of a procedure definition for one request."""
      return copy.deepcopy(proc)


  class VdlError(Exception):
      """Structured error returned by VDL HTTP-RPC calls.

      Application errors ('ok: false' envelopes) and client transport or
      decoding failures are both surfaced as 'VdlError'; 'code' and
      'category' distinguish them.
      """

      def __init__(
          self,
          message: str,
          *,
          category: str | None = None,
          code: str | None = None,
          details: dict[str, Any] | None = None,
      ) -> None:
          super().__init__(message)
          self.message = message
          self.category = category
          self.code = code
          self.details = details

      def to_dict(self) -> dict[str, Any]:
          """Serializes the error, omitting absent optional fields."""
          result: dict[str, Any] = {"message": self.message}
          if self.category is not None:
              result["category"] = self.category
          if self.code is not None:
              result["code"] = self.code
          if self.details is not None:
              result["details"] = self.details
          return result

      def __repr__(self) -> str:
          return (
              f"VdlError(message={self.message!r}, category={self.category!r}, "
              f"code={self.code!r}, details={self.details!r})"
          )


  class InvalidInputError(VdlError):
      """Raised when a procedure input fails client-side validation."""

      def __init__(self, message: str, *, details: dict[str, Any] | None = None) -> None:
          super().__init__(
              message, category="ValidationError", code="INVALID_INPUT", details=details
          )


  class InvalidOutputError(VdlError):
      """Raised when a procedure output fails client-side validation."""

      def __init__(self, message: str, *, details: dict[str, Any] | None = None) -> None:
          super().__init__(
              message, category="ValidationError", code="INVALID_OUTPUT", details=details
          )


  def _as_error(error: BaseException) -> VdlError:
      """Normalizes an arbitrary exception into a 'VdlError'."""
      if isinstance(error, VdlError):
          return error
      return VdlError(str(error) or repr(error))


  def input_as(value: Any, expected_type: type[_T]) -> _T | None:
      """Returns 'value' as 'expected_type', or 'None' when it does not match."""
      return value if isinstance(value, expected_type) else None


  @dataclass(frozen=True)
  class RetryDecisionContext:
      """Context handed to a retry decider after a failed attempt."""

      attempt: int
      max_attempts: int
      error: VdlError
      input: Any
      proc: ProcDefinition | None
      default_retryable: bool


  @dataclass(frozen=True)
  class RetryConfig:
      """Retry policy for procedure calls. One attempt by default."""

      max_attempts: int = 1
      initial_delay: float = 0.0
      max_delay: float = 0.0
      delay_multiplier: float = 1.0
      jitter: float = 0.2
      should_retry: Any = None

      def __post_init__(self) -> None:
          object.__setattr__(self, "max_attempts", max(1, int(self.max_attempts)))
          object.__setattr__(self, "initial_delay", max(0.0, float(self.initial_delay)))
          object.__setattr__(self, "max_delay", max(0.0, float(self.max_delay)))
          object.__setattr__(self, "delay_multiplier", max(1.0, float(self.delay_multiplier)))
          object.__setattr__(self, "jitter", min(1.0, max(0.0, float(self.jitter))))


  @dataclass(frozen=True)
  class TimeoutConfig:
      """Timeout policy for procedure calls, in seconds (30 by default)."""

      timeout: float = 30.0

      def __post_init__(self) -> None:
          object.__setattr__(self, "timeout", max(0.0, float(self.timeout)))


  _DEFAULT_RETRY_CONFIG = RetryConfig()
  _DEFAULT_TIMEOUT_CONFIG = TimeoutConfig()


  @dataclass(frozen=True)
  class RequestInfo:
      """Information about the procedure call currently being executed."""

      rpc_name: str
      proc_name: str
      input: Any
      annotations: tuple[Annotation, ...] = ()
      proc: ProcDefinition | None = None
      headers: dict[str, str] = field(default_factory=dict)

      def input_as(self, expected_type: type[_T]) -> _T | None:
          """Returns the request input as 'expected_type', when it matches."""
          return input_as(self.input, expected_type)


  @dataclass
  class HttpRequest:
      """One outgoing HTTP request handed to an HTTP adapter."""

      method: str
      url: str
      headers: dict[str, str]
      body: bytes
      timeout: float | None = None


  @dataclass
  class HttpResponse:
      """One incoming HTTP response returned by an HTTP adapter."""

      status: int
      headers: Mapping[str, str]
      body: bytes

      def __post_init__(self) -> None:
          if isinstance(self.body, str):
              self.body = self.body.encode("utf-8")
          elif isinstance(self.body, (bytearray, memoryview)):
              self.body = bytes(self.body)


  class SyncHttpAdapter(Protocol):
      """Synchronous HTTP transport. Supply an instance to the sync client."""

      def send(self, request: HttpRequest) -> HttpResponse:
          """Sends one request and returns the raw HTTP response."""
          ...


  class AsyncHttpAdapter(Protocol):
      """Asynchronous HTTP transport. Supply an instance to the async client."""

      async def send(self, request: HttpRequest) -> HttpResponse:
          """Sends one request and returns the raw HTTP response."""
          ...


  # Header providers receive the mutable headers dict before every attempt.
  # They may mutate it in place or return a mapping to merge into it.
  SyncHeaderProvider = Callable[[dict[str, str]], Any]
  AsyncHeaderProvider = Callable[[dict[str, str]], Any]

  # Invokers return the decoded success envelope dict, or raise 'VdlError'.
  SyncInvoker = Callable[[RequestInfo], dict[str, Any]]
  AsyncInvoker = Callable[[RequestInfo], Awaitable[dict[str, Any]]]

  # Interceptors wrap the invoker chain around one procedure call.
  SyncInterceptor = Callable[[RequestInfo, SyncInvoker], dict[str, Any]]
  AsyncInterceptor = Callable[[RequestInfo, AsyncInvoker], Any]

  SyncRetryDecider = Callable[[RetryDecisionContext], bool]
  AsyncRetryDecider = Callable[[RetryDecisionContext], Any]


  def _find_proc(rpc_name: str, proc_name: str) -> ProcDefinition | None:
      for proc in globals().get("VDL_PROCS", ()):
          if proc.rpc_name == rpc_name and proc.name == proc_name:
              return proc
      return None


  def _calculate_backoff(config: RetryConfig, attempt: int) -> float:
      delay = config.initial_delay
      for _ in range(attempt - 1):
          delay *= config.delay_multiplier
      if config.max_delay > 0:
          delay = min(delay, config.max_delay)
      if delay <= 0 or config.jitter <= 0:
          return delay
      low = max(0.0, delay * (1.0 - config.jitter))
      high = delay * (1.0 + config.jitter)
      return random.uniform(low, high)


  def _json_default(value: Any) -> Any:
      if isinstance(value, Enum):
          return value.value
      if isinstance(value, datetime):
          text = value.isoformat()
          return text[:-6] + "Z" if text.endswith("+00:00") else text
      if is_dataclass(value) and not isinstance(value, type):
          if hasattr(value, "to_dict"):
              return value.to_dict()
          return dataclasses.asdict(value)
      raise TypeError(f"Object of type {type(value).__name__} is not JSON serializable")


  def _encode_input(value: Any, rpc_name: str, proc_name: str) -> bytes:
      if value is None:
          return b"{}"
      try:
          if isinstance(value, Mapping):
              payload: Any = dict(value)
          elif hasattr(value, "to_dict"):
              payload = value.to_dict()
          else:
              payload = value
          return json.dumps(payload, default=_json_default).encode("utf-8")
      except VdlError:
          raise
      except Exception as error:
          raise VdlError(
              f"Failed to encode input for {rpc_name}.{proc_name}: {error}",
              category="ClientError",
              code="ENCODE_INPUT",
          ) from error


  def _validate_typed_input(value: Any, expected_type: type[_T]) -> _T:
      """Validates a call input against its generated model type.

      Accepts an instance of the model type or a plain mapping with wire
      keys (the Python analogue of the plain object inputs used by the
      TypeScript and Go clients).
      """
      try:
          if isinstance(value, expected_type):
              data = value.to_dict() if hasattr(value, "to_dict") else dict(value.__dict__)
          elif isinstance(value, Mapping):
              data = dict(value)
          else:
              raise InvalidInputError(
                  f"Expected {expected_type.__name__} or a mapping, got {type(value).__name__}"
              )
          return expected_type.from_dict(data)
      except InvalidInputError:
          raise
      except Exception as error:
          raise InvalidInputError(str(error)) from error


  def _decode_output(
      envelope: Mapping[str, Any], output_type: type[_T], rpc_name: str, proc_name: str
  ) -> _T:
      if "output" not in envelope:
          raise InvalidOutputError(
              f"Missing output for {rpc_name}.{proc_name}",
              details={"rpc": rpc_name, "proc": proc_name},
          )
      try:
          return output_type.from_dict(envelope["output"])
      except Exception as error:
          raise InvalidOutputError(
              f"Invalid output for {rpc_name}.{proc_name}: {error}",
              details={"rpc": rpc_name, "proc": proc_name},
          ) from error


  def _parse_envelope(body: bytes, max_bytes: int) -> dict[str, Any]:
      if len(body) > max_bytes:
          raise VdlError(
              "Response body too large", category="HTTPError", code="BODY_TOO_LARGE"
          )
      try:
          parsed = json.loads(body.decode("utf-8"))
      except Exception as error:
          raise VdlError(
              f"Failed to decode response: {error}",
              category="ClientError",
              code="DECODE_RESPONSE",
          ) from error
      if not isinstance(parsed, Mapping) or type(parsed.get("ok")) is not bool:
          raise VdlError(
              "Failed to decode response: expected an envelope object with a boolean ok field",
              category="ClientError",
              code="DECODE_RESPONSE",
          )
      return dict(parsed)


  def _error_from_envelope(envelope: Mapping[str, Any]) -> VdlError:
      error = envelope.get("error")
      if not isinstance(error, Mapping):
          raise VdlError(
              "Failed to decode response: error envelope without an error object",
              category="ClientError",
              code="DECODE_RESPONSE",
          )
      message = error.get("message")
      if not isinstance(message, str) or not message:
          message = "Unknown error"
      category = error.get("category")
      code = error.get("code")
      details = error.get("details")
      if details is not None and not isinstance(details, Mapping):
          raise VdlError(
              "Failed to decode response: error details must be an object",
              category="ClientError",
              code="DECODE_RESPONSE",
          )
      return VdlError(
          message,
          category=category if isinstance(category, str) else None,
          code=code if isinstance(code, str) else None,
          details=dict(details) if isinstance(details, Mapping) else None,
      )


  def _validate_returned_envelope(envelope: Any) -> dict[str, Any]:
      if not isinstance(envelope, Mapping) or type(envelope.get("ok")) is not bool:
          raise VdlError(
              "Interceptor returned an invalid envelope",
              category="ClientError",
              code="DECODE_RESPONSE",
          )
      if envelope.get("ok") is True:
          return dict(envelope)
      raise _error_from_envelope(envelope)


  def _adapter_send(adapter: Any, request: HttpRequest) -> Any:
      send = getattr(adapter, "send", None)
      if callable(send):
          return send(request)
      if callable(adapter):
          return adapter(request)
      raise TypeError("HTTP adapter must define send(request) or be callable")


  class StdlibSyncHttpAdapter:
      """Default synchronous adapter based on 'urllib' from the standard library."""

      def send(self, request: HttpRequest) -> HttpResponse:
          http_request = urllib.request.Request(
              request.url,
              data=request.body,
              method=request.method,
              headers=dict(request.headers),
          )
          try:
              with urllib.request.urlopen(http_request, timeout=request.timeout) as response:
                  return HttpResponse(
                      status=int(response.status),
                      headers=dict(response.headers.items()),
                      body=response.read(),
                  )
          except urllib.error.HTTPError as error:
              try:
                  body = error.read()
              except Exception:
                  body = b""
              headers = dict(error.headers.items()) if error.headers else {}
              return HttpResponse(status=int(error.code), headers=headers, body=body)


  class StdlibAsyncHttpAdapter:
      """Default asynchronous adapter: runs the stdlib sync adapter in a thread."""

      def __init__(self, sync_adapter: Any = None) -> None:
          self._sync_adapter = sync_adapter if sync_adapter is not None else StdlibSyncHttpAdapter()

      async def send(self, request: HttpRequest) -> HttpResponse:
          return await asyncio.to_thread(_adapter_send_sync_checked, self._sync_adapter, request)


  def _adapter_send_sync_checked(adapter: Any, request: HttpRequest) -> HttpResponse:
      result = _adapter_send(adapter, request)
      if inspect.isawaitable(result):
          if hasattr(result, "close"):
              result.close()
          raise TypeError(
              "Async HTTP adapter used with the synchronous client. "
              "Use AsyncClient or provide a synchronous adapter."
          )
      return result


  def _apply_header_provider_result(result: Any, headers: dict[str, str]) -> None:
      if isinstance(result, Mapping):
          headers.update(result)


  def _effective_retry(
      global_config: RetryConfig | None,
      rpc_configs: dict[str, RetryConfig],
      rpc_name: str,
      override: RetryConfig | None,
  ) -> RetryConfig:
      if override is not None:
          return override
      if rpc_name in rpc_configs:
          return rpc_configs[rpc_name]
      if global_config is not None:
          return global_config
      return _DEFAULT_RETRY_CONFIG


  def _effective_timeout(
      global_config: TimeoutConfig | None,
      rpc_configs: dict[str, TimeoutConfig],
      rpc_name: str,
      override: TimeoutConfig | None,
  ) -> TimeoutConfig:
      if override is not None:
          return override
      if rpc_name in rpc_configs:
          return rpc_configs[rpc_name]
      if global_config is not None:
          return global_config
      return _DEFAULT_TIMEOUT_CONFIG
`
);
var SYNC_RUNTIME_SOURCE = dedent2(
  /* python */
  `
  # ---------------------------------------------------------------------------
  # Synchronous client runtime
  # ---------------------------------------------------------------------------


  class _SyncCore:
      """Core engine behind the generated synchronous client."""

      def __init__(
          self,
          base_url: str,
          *,
          adapter: Any = None,
          header_providers: Any = None,
          interceptors: Any = None,
          retry_config: RetryConfig | None = None,
          timeout_config: TimeoutConfig | None = None,
          max_response_body_bytes: int = DEFAULT_MAX_RESPONSE_BODY_BYTES,
      ) -> None:
          self.base_url = base_url.rstrip("/")
          self.adapter = adapter if adapter is not None else StdlibSyncHttpAdapter()
          self.header_providers: list[Any] = list(header_providers or [])
          self.interceptors: list[Any] = list(interceptors or [])
          self.retry_config = retry_config
          self.timeout_config = timeout_config
          self.max_response_body_bytes = (
              int(max_response_body_bytes)
              if max_response_body_bytes and int(max_response_body_bytes) > 0
              else DEFAULT_MAX_RESPONSE_BODY_BYTES
          )
          self.rpc_header_providers: dict[str, list[Any]] = {}
          self.rpc_interceptors: dict[str, list[Any]] = {}
          self.rpc_retry_configs: dict[str, RetryConfig] = {}
          self.rpc_timeout_configs: dict[str, TimeoutConfig] = {}

      def set_rpc_header_provider(self, rpc_name: str, provider: Any) -> None:
          self.rpc_header_providers.setdefault(rpc_name, []).append(provider)

      def add_rpc_interceptor(self, rpc_name: str, interceptor: Any) -> None:
          self.rpc_interceptors.setdefault(rpc_name, []).append(interceptor)

      def set_rpc_retry_config(self, rpc_name: str, config: RetryConfig) -> None:
          self.rpc_retry_configs[rpc_name] = config

      def set_rpc_timeout_config(self, rpc_name: str, config: TimeoutConfig) -> None:
          self.rpc_timeout_configs[rpc_name] = config

      def _apply_headers(
          self, rpc_name: str, headers: dict[str, str], proc_providers: Any
      ) -> None:
          providers: list[Any] = []
          providers.extend(self.header_providers)
          providers.extend(self.rpc_header_providers.get(rpc_name, []))
          providers.extend(proc_providers or [])
          for provider in providers:
              result = provider(headers)
              if inspect.isawaitable(result):
                  if hasattr(result, "close"):
                      result.close()
                  raise TypeError(
                      "Async header provider used with the synchronous client. "
                      "Use AsyncClient or provide a synchronous provider."
                  )
              _apply_header_provider_result(result, headers)

      @staticmethod
      def _should_retry(config: RetryConfig, context: RetryDecisionContext) -> bool:
          if config.should_retry is None:
              return context.default_retryable
          result = config.should_retry(context)
          if inspect.isawaitable(result):
              if hasattr(result, "close"):
                  result.close()
              raise TypeError("Async retry decider used with the synchronous client.")
          return bool(result)

      def call_proc(
          self,
          rpc_name: str,
          proc_name: str,
          input_value: Any,
          *,
          proc_header_providers: Any = (),
          retry_config: RetryConfig | None = None,
          timeout_config: TimeoutConfig | None = None,
      ) -> dict[str, Any]:
          found = _find_proc(rpc_name, proc_name)
          if found is None:
              raise VdlError(
                  f"{rpc_name}.{proc_name} proc not found in schema",
                  category="ClientError",
                  code="INVALID_PROC",
                  details={"rpc": rpc_name, "proc": proc_name},
              )
          proc = _clone_proc(found)
          request_info = RequestInfo(
              rpc_name=rpc_name,
              proc_name=proc_name,
              input=input_value,
              annotations=proc.annotations,
              proc=proc,
          )
          handler: Any = lambda req: self._invoke(
              req,
              proc,
              proc_header_providers,
              retry_config,
              timeout_config,
          )
          interceptors: list[Any] = []
          interceptors.extend(self.interceptors)
          interceptors.extend(self.rpc_interceptors.get(rpc_name, []))
          for interceptor in reversed(interceptors):
              handler = _wrap_sync_interceptor(interceptor, handler)
          return _validate_returned_envelope(handler(request_info))

      def _invoke(
          self,
          req: RequestInfo,
          proc: ProcDefinition,
          proc_header_providers: Any,
          proc_retry_config: RetryConfig | None,
          proc_timeout_config: TimeoutConfig | None,
      ) -> dict[str, Any]:
          retry_config = _effective_retry(
              self.retry_config, self.rpc_retry_configs, req.rpc_name, proc_retry_config
          )
          timeout_config = _effective_timeout(
              self.timeout_config, self.rpc_timeout_configs, req.rpc_name, proc_timeout_config
          )
          payload = _encode_input(req.input, req.rpc_name, req.proc_name)
          last_error: VdlError | None = None

          for attempt in range(1, retry_config.max_attempts + 1):
              headers: dict[str, str] = {
                  "content-type": "application/json",
                  "accept": "application/json",
              }
              headers.update(req.headers or {})
              try:
                  self._apply_headers(req.rpc_name, headers, proc_header_providers)
              except VdlError:
                  raise
              except Exception as error:
                  raise _as_error(error) from error

              request = HttpRequest(
                  method="POST",
                  url=self.base_url + proc.path,
                  headers=headers,
                  body=payload,
                  timeout=timeout_config.timeout if timeout_config.timeout > 0 else None,
              )

              error: VdlError | None = None
              default_retryable = True
              response: Any = None
              try:
                  response = _adapter_send_sync_checked(self.adapter, request)
              except TimeoutError:
                  error = VdlError(
                      "Request timeout",
                      category="TimeoutError",
                      code="REQUEST_TIMEOUT",
                      details={"attempt": attempt},
                  )
              except VdlError:
                  raise
              except Exception as send_error:
                  error = VdlError(
                      str(send_error) or send_error.__class__.__name__,
                      category="TransportError",
                      code="TRANSPORT_ERROR",
                  )

              if error is None:
                  if response is None:
                      error = VdlError(
                          "Empty response from transport",
                          category="HTTPError",
                          code="BAD_RESPONSE",
                      )
                  elif int(response.status) != 200:
                      error = VdlError(
                          f"Unexpected HTTP status: {int(response.status)}",
                          category="HTTPError",
                          code="BAD_STATUS",
                          details={"status": int(response.status)},
                      )
                      default_retryable = int(response.status) >= 500
                  else:
                      try:
                          envelope = _parse_envelope(
                              bytes(response.body), self.max_response_body_bytes
                          )
                      except VdlError as decode_error:
                          error = decode_error
                          default_retryable = False
                      else:
                          if envelope.get("ok") is True:
                              return envelope
                          try:
                              error = _error_from_envelope(envelope)
                          except VdlError as decode_error:
                              error = decode_error
                          default_retryable = False

              if attempt < retry_config.max_attempts and self._should_retry(
                  retry_config,
                  RetryDecisionContext(
                      attempt=attempt,
                      max_attempts=retry_config.max_attempts,
                      error=error,
                      input=req.input,
                      proc=_clone_proc(proc),
                      default_retryable=default_retryable,
                  ),
              ):
                  last_error = error
                  delay = _calculate_backoff(retry_config, attempt)
                  if delay > 0:
                      time.sleep(delay)
                  continue
              raise error

          raise last_error or VdlError(
              "Unknown error", category="ClientError", code="UNKNOWN"
          )


  def _wrap_sync_interceptor(interceptor: Any, nxt: Any) -> Any:
      def call(req: RequestInfo) -> Any:
          return interceptor(req, nxt)

      return call


  class _SyncProcBuilderBase:
      """Base class for generated synchronous procedure builders."""

      def __init__(self, core: _SyncCore, rpc_name: str, proc_name: str) -> None:
          self._core = core
          self._rpc_name = rpc_name
          self._proc_name = proc_name
          self._header_providers: list[Any] = []
          self._retry_config: RetryConfig | None = None
          self._timeout_config: TimeoutConfig | None = None

      def with_header(self, key: str, value: str) -> Self:
          """Adds a static header to this procedure call."""
          self._header_providers.append(
              lambda headers, k=key, v=value: headers.__setitem__(k, v)
          )
          return self

      def with_header_provider(self, provider: SyncHeaderProvider) -> Self:
          """Adds a dynamic header provider to this procedure call."""
          self._header_providers.append(provider)
          return self

      def with_retry_config(self, config: RetryConfig) -> Self:
          """Sets the retry policy for this procedure call."""
          self._retry_config = config
          return self

      def with_retries(
          self,
          max_attempts: int = 3,
          *,
          initial_delay: float = 0.0,
          max_delay: float = 0.0,
          delay_multiplier: float = 1.0,
          jitter: float = 0.2,
          should_retry: Any = None,
      ) -> Self:
          """Configures retry behavior for this procedure call."""
          self._retry_config = RetryConfig(
              max_attempts=max_attempts,
              initial_delay=initial_delay,
              max_delay=max_delay,
              delay_multiplier=delay_multiplier,
              jitter=jitter,
              should_retry=should_retry,
          )
          return self

      def with_timeout_config(self, config: TimeoutConfig) -> Self:
          """Sets the timeout policy for this procedure call."""
          self._timeout_config = config
          return self

      def with_timeout(self, timeout: Any) -> Self:
          """Sets the timeout for this procedure call, in seconds."""
          self._timeout_config = (
              timeout if isinstance(timeout, TimeoutConfig) else TimeoutConfig(float(timeout))
          )
          return self

      def _call(self, input_value: Any) -> dict[str, Any]:
          return self._core.call_proc(
              self._rpc_name,
              self._proc_name,
              input_value,
              proc_header_providers=self._header_providers,
              retry_config=self._retry_config,
              timeout_config=self._timeout_config,
          )


  class _SyncServiceBase:
      """Base class for generated synchronous service accessors."""

      def __init__(self, core: _SyncCore, rpc_name: str) -> None:
          self._core = core
          self._rpc_name = rpc_name

      def with_header(self, key: str, value: str) -> Self:
          """Adds a static default header for every request to this service."""
          self._core.set_rpc_header_provider(
              self._rpc_name, lambda headers, k=key, v=value: headers.__setitem__(k, v)
          )
          return self

      def with_header_provider(self, provider: SyncHeaderProvider) -> Self:
          """Adds a dynamic default header provider for this service."""
          self._core.set_rpc_header_provider(self._rpc_name, provider)
          return self

      def with_interceptor(self, interceptor: SyncInterceptor) -> Self:
          """Adds an interceptor for every request to this service."""
          self._core.add_rpc_interceptor(self._rpc_name, interceptor)
          return self

      def with_retry_config(self, config: RetryConfig) -> Self:
          """Sets the retry policy for procedures in this service."""
          self._core.set_rpc_retry_config(self._rpc_name, config)
          return self

      def with_retries(
          self,
          max_attempts: int = 3,
          *,
          initial_delay: float = 0.0,
          max_delay: float = 0.0,
          delay_multiplier: float = 1.0,
          jitter: float = 0.2,
          should_retry: Any = None,
      ) -> Self:
          """Configures the retry policy for this service."""
          self._core.set_rpc_retry_config(
              self._rpc_name,
              RetryConfig(
                  max_attempts=max_attempts,
                  initial_delay=initial_delay,
                  max_delay=max_delay,
                  delay_multiplier=delay_multiplier,
                  jitter=jitter,
                  should_retry=should_retry,
              ),
          )
          return self

      def with_timeout_config(self, config: TimeoutConfig) -> Self:
          """Sets the timeout policy for procedures in this service."""
          self._core.set_rpc_timeout_config(self._rpc_name, config)
          return self

      def with_timeout(self, timeout: Any) -> Self:
          """Sets the timeout for this service, in seconds."""
          config = (
              timeout if isinstance(timeout, TimeoutConfig) else TimeoutConfig(float(timeout))
          )
          self._core.set_rpc_timeout_config(self._rpc_name, config)
          return self
`
);
var ASYNC_RUNTIME_SOURCE = dedent2(
  /* python */
  `
  # ---------------------------------------------------------------------------
  # Asynchronous client runtime
  # ---------------------------------------------------------------------------


  class _AsyncCore:
      """Core engine behind the generated asynchronous client."""

      def __init__(
          self,
          base_url: str,
          *,
          adapter: Any = None,
          header_providers: Any = None,
          interceptors: Any = None,
          retry_config: RetryConfig | None = None,
          timeout_config: TimeoutConfig | None = None,
          max_response_body_bytes: int = DEFAULT_MAX_RESPONSE_BODY_BYTES,
      ) -> None:
          self.base_url = base_url.rstrip("/")
          self.adapter = adapter if adapter is not None else StdlibAsyncHttpAdapter()
          self.header_providers: list[Any] = list(header_providers or [])
          self.interceptors: list[Any] = list(interceptors or [])
          self.retry_config = retry_config
          self.timeout_config = timeout_config
          self.max_response_body_bytes = (
              int(max_response_body_bytes)
              if max_response_body_bytes and int(max_response_body_bytes) > 0
              else DEFAULT_MAX_RESPONSE_BODY_BYTES
          )
          self.rpc_header_providers: dict[str, list[Any]] = {}
          self.rpc_interceptors: dict[str, list[Any]] = {}
          self.rpc_retry_configs: dict[str, RetryConfig] = {}
          self.rpc_timeout_configs: dict[str, TimeoutConfig] = {}

      def set_rpc_header_provider(self, rpc_name: str, provider: Any) -> None:
          self.rpc_header_providers.setdefault(rpc_name, []).append(provider)

      def add_rpc_interceptor(self, rpc_name: str, interceptor: Any) -> None:
          self.rpc_interceptors.setdefault(rpc_name, []).append(interceptor)

      def set_rpc_retry_config(self, rpc_name: str, config: RetryConfig) -> None:
          self.rpc_retry_configs[rpc_name] = config

      def set_rpc_timeout_config(self, rpc_name: str, config: TimeoutConfig) -> None:
          self.rpc_timeout_configs[rpc_name] = config

      async def _apply_headers(
          self, rpc_name: str, headers: dict[str, str], proc_providers: Any
      ) -> None:
          providers: list[Any] = []
          providers.extend(self.header_providers)
          providers.extend(self.rpc_header_providers.get(rpc_name, []))
          providers.extend(proc_providers or [])
          for provider in providers:
              result = provider(headers)
              if inspect.isawaitable(result):
                  result = await result
              _apply_header_provider_result(result, headers)

      @staticmethod
      async def _should_retry(config: RetryConfig, context: RetryDecisionContext) -> bool:
          if config.should_retry is None:
              return context.default_retryable
          result = config.should_retry(context)
          if inspect.isawaitable(result):
              result = await result
          return bool(result)

      async def call_proc(
          self,
          rpc_name: str,
          proc_name: str,
          input_value: Any,
          *,
          proc_header_providers: Any = (),
          retry_config: RetryConfig | None = None,
          timeout_config: TimeoutConfig | None = None,
      ) -> dict[str, Any]:
          found = _find_proc(rpc_name, proc_name)
          if found is None:
              raise VdlError(
                  f"{rpc_name}.{proc_name} proc not found in schema",
                  category="ClientError",
                  code="INVALID_PROC",
                  details={"rpc": rpc_name, "proc": proc_name},
              )
          proc = _clone_proc(found)
          request_info = RequestInfo(
              rpc_name=rpc_name,
              proc_name=proc_name,
              input=input_value,
              annotations=proc.annotations,
              proc=proc,
          )

          async def invoke(req: RequestInfo) -> dict[str, Any]:
              return await self._invoke(
                  req,
                  proc,
                  proc_header_providers,
                  retry_config,
                  timeout_config,
              )

          handler: Any = invoke
          interceptors: list[Any] = []
          interceptors.extend(self.interceptors)
          interceptors.extend(self.rpc_interceptors.get(rpc_name, []))
          for interceptor in reversed(interceptors):
              handler = _wrap_async_interceptor(interceptor, handler)
          envelope = handler(request_info)
          if inspect.isawaitable(envelope):
              envelope = await envelope
          return _validate_returned_envelope(envelope)

      async def _invoke(
          self,
          req: RequestInfo,
          proc: ProcDefinition,
          proc_header_providers: Any,
          proc_retry_config: RetryConfig | None,
          proc_timeout_config: TimeoutConfig | None,
      ) -> dict[str, Any]:
          retry_config = _effective_retry(
              self.retry_config, self.rpc_retry_configs, req.rpc_name, proc_retry_config
          )
          timeout_config = _effective_timeout(
              self.timeout_config, self.rpc_timeout_configs, req.rpc_name, proc_timeout_config
          )
          payload = _encode_input(req.input, req.rpc_name, req.proc_name)
          last_error: VdlError | None = None

          for attempt in range(1, retry_config.max_attempts + 1):
              headers: dict[str, str] = {
                  "content-type": "application/json",
                  "accept": "application/json",
              }
              headers.update(req.headers or {})
              try:
                  await self._apply_headers(req.rpc_name, headers, proc_header_providers)
              except VdlError:
                  raise
              except Exception as error:
                  raise _as_error(error) from error

              request = HttpRequest(
                  method="POST",
                  url=self.base_url + proc.path,
                  headers=headers,
                  body=payload,
                  timeout=timeout_config.timeout if timeout_config.timeout > 0 else None,
              )

              error: VdlError | None = None
              default_retryable = True
              response: Any = None
              try:
                  result = _adapter_send(self.adapter, request)
                  if inspect.isawaitable(result):
                      if request.timeout:
                          result = await asyncio.wait_for(result, timeout=request.timeout)
                      else:
                          result = await result
                  response = result
              except TimeoutError:
                  error = VdlError(
                      "Request timeout",
                      category="TimeoutError",
                      code="REQUEST_TIMEOUT",
                      details={"attempt": attempt},
                  )
              except VdlError:
                  raise
              except Exception as send_error:
                  error = VdlError(
                      str(send_error) or send_error.__class__.__name__,
                      category="TransportError",
                      code="TRANSPORT_ERROR",
                  )

              if error is None:
                  if response is None:
                      error = VdlError(
                          "Empty response from transport",
                          category="HTTPError",
                          code="BAD_RESPONSE",
                      )
                  elif int(response.status) != 200:
                      error = VdlError(
                          f"Unexpected HTTP status: {int(response.status)}",
                          category="HTTPError",
                          code="BAD_STATUS",
                          details={"status": int(response.status)},
                      )
                      default_retryable = int(response.status) >= 500
                  else:
                      try:
                          envelope = _parse_envelope(
                              bytes(response.body), self.max_response_body_bytes
                          )
                      except VdlError as decode_error:
                          error = decode_error
                          default_retryable = False
                      else:
                          if envelope.get("ok") is True:
                              return envelope
                          try:
                              error = _error_from_envelope(envelope)
                          except VdlError as decode_error:
                              error = decode_error
                          default_retryable = False

              if attempt < retry_config.max_attempts and await self._should_retry(
                  retry_config,
                  RetryDecisionContext(
                      attempt=attempt,
                      max_attempts=retry_config.max_attempts,
                      error=error,
                      input=req.input,
                      proc=_clone_proc(proc),
                      default_retryable=default_retryable,
                  ),
              ):
                  last_error = error
                  delay = _calculate_backoff(retry_config, attempt)
                  if delay > 0:
                      await asyncio.sleep(delay)
                  continue
              raise error

          raise last_error or VdlError(
              "Unknown error", category="ClientError", code="UNKNOWN"
          )


  def _wrap_async_interceptor(interceptor: Any, nxt: Any) -> Any:
      async def call(req: RequestInfo) -> Any:
          result = interceptor(req, nxt)
          if inspect.isawaitable(result):
              result = await result
          return result

      return call


  class _AsyncProcBuilderBase:
      """Base class for generated asynchronous procedure builders."""

      def __init__(self, core: _AsyncCore, rpc_name: str, proc_name: str) -> None:
          self._core = core
          self._rpc_name = rpc_name
          self._proc_name = proc_name
          self._header_providers: list[Any] = []
          self._retry_config: RetryConfig | None = None
          self._timeout_config: TimeoutConfig | None = None

      def with_header(self, key: str, value: str) -> Self:
          """Adds a static header to this procedure call."""
          self._header_providers.append(
              lambda headers, k=key, v=value: headers.__setitem__(k, v)
          )
          return self

      def with_header_provider(self, provider: AsyncHeaderProvider) -> Self:
          """Adds a dynamic header provider to this procedure call."""
          self._header_providers.append(provider)
          return self

      def with_retry_config(self, config: RetryConfig) -> Self:
          """Sets the retry policy for this procedure call."""
          self._retry_config = config
          return self

      def with_retries(
          self,
          max_attempts: int = 3,
          *,
          initial_delay: float = 0.0,
          max_delay: float = 0.0,
          delay_multiplier: float = 1.0,
          jitter: float = 0.2,
          should_retry: Any = None,
      ) -> Self:
          """Configures retry behavior for this procedure call."""
          self._retry_config = RetryConfig(
              max_attempts=max_attempts,
              initial_delay=initial_delay,
              max_delay=max_delay,
              delay_multiplier=delay_multiplier,
              jitter=jitter,
              should_retry=should_retry,
          )
          return self

      def with_timeout_config(self, config: TimeoutConfig) -> Self:
          """Sets the timeout policy for this procedure call."""
          self._timeout_config = config
          return self

      def with_timeout(self, timeout: Any) -> Self:
          """Sets the timeout for this procedure call, in seconds."""
          self._timeout_config = (
              timeout if isinstance(timeout, TimeoutConfig) else TimeoutConfig(float(timeout))
          )
          return self

      async def _call(self, input_value: Any) -> dict[str, Any]:
          return await self._core.call_proc(
              self._rpc_name,
              self._proc_name,
              input_value,
              proc_header_providers=self._header_providers,
              retry_config=self._retry_config,
              timeout_config=self._timeout_config,
          )


  class _AsyncServiceBase:
      """Base class for generated asynchronous service accessors."""

      def __init__(self, core: _AsyncCore, rpc_name: str) -> None:
          self._core = core
          self._rpc_name = rpc_name

      def with_header(self, key: str, value: str) -> Self:
          """Adds a static default header for every request to this service."""
          self._core.set_rpc_header_provider(
              self._rpc_name, lambda headers, k=key, v=value: headers.__setitem__(k, v)
          )
          return self

      def with_header_provider(self, provider: AsyncHeaderProvider) -> Self:
          """Adds a dynamic default header provider for this service."""
          self._core.set_rpc_header_provider(self._rpc_name, provider)
          return self

      def with_interceptor(self, interceptor: AsyncInterceptor) -> Self:
          """Adds an interceptor for every request to this service."""
          self._core.add_rpc_interceptor(self._rpc_name, interceptor)
          return self

      def with_retry_config(self, config: RetryConfig) -> Self:
          """Sets the retry policy for procedures in this service."""
          self._core.set_rpc_retry_config(self._rpc_name, config)
          return self

      def with_retries(
          self,
          max_attempts: int = 3,
          *,
          initial_delay: float = 0.0,
          max_delay: float = 0.0,
          delay_multiplier: float = 1.0,
          jitter: float = 0.2,
          should_retry: Any = None,
      ) -> Self:
          """Configures the retry policy for this service."""
          self._core.set_rpc_retry_config(
              self._rpc_name,
              RetryConfig(
                  max_attempts=max_attempts,
                  initial_delay=initial_delay,
                  max_delay=max_delay,
                  delay_multiplier=delay_multiplier,
                  jitter=jitter,
                  should_retry=should_retry,
              ),
          )
          return self

      def with_timeout_config(self, config: TimeoutConfig) -> Self:
          """Sets the timeout policy for procedures in this service."""
          self._core.set_rpc_timeout_config(self._rpc_name, config)
          return self

      def with_timeout(self, timeout: Any) -> Self:
          """Sets the timeout for this service, in seconds."""
          config = (
              timeout if isinstance(timeout, TimeoutConfig) else TimeoutConfig(float(timeout))
          )
          self._core.set_rpc_timeout_config(self._rpc_name, config)
          return self
`
);

// src/stages/emit/files/client/generate.ts
var SYNC_FLAVOR = {
  isAsync: false,
  coreType: "_SyncCore",
  adapterType: "SyncHttpAdapter",
  headerProviderType: "SyncHeaderProvider",
  interceptorType: "SyncInterceptor",
  serviceBase: "_SyncServiceBase",
  builderBase: "_SyncProcBuilderBase",
  clientClass: "Client",
  builderClass: "ClientBuilder",
  factoryName: "NewClient",
  rpcRegistryClass: "_RpcRegistry"
};
var ASYNC_FLAVOR = {
  isAsync: true,
  coreType: "_AsyncCore",
  adapterType: "AsyncHttpAdapter",
  headerProviderType: "AsyncHeaderProvider",
  interceptorType: "AsyncInterceptor",
  serviceBase: "_AsyncServiceBase",
  builderBase: "_AsyncProcBuilderBase",
  clientClass: "AsyncClient",
  builderClass: "AsyncClientBuilder",
  factoryName: "NewAsyncClient",
  rpcRegistryClass: "_AsyncRpcRegistry"
};
function generateClientFile(context) {
  const sections = [
    renderModuleHeader(context),
    renderCoreSource(),
    renderCatalogSource(context),
    renderSyncRuntimeSource(),
    renderAsyncRuntimeSource(),
    renderFlavorFacade(SYNC_FLAVOR, context),
    renderFlavorFacade(ASYNC_FLAVOR, context),
    renderAllSection(context)
  ];
  return { path: "client.py", content: `${sections.join("\n\n\n")}
` };
}
__name(generateClientFile, "generateClientFile");
function renderModuleHeader(context) {
  const lines = [
    '"""Generated VDL HTTP RPC Python client.',
    "",
    "Generated from the VPP-2 protocol. Data models are generated separately",
    "by varavelio/vdl-plugin-py. This module has zero third-party",
    "dependencies; the default transport uses urllib from the standard library.",
    '"""',
    "",
    "from __future__ import annotations",
    "",
    "import asyncio",
    "import copy",
    "import dataclasses",
    "import inspect",
    "import json",
    "import random",
    "import time",
    "import urllib.error",
    "import urllib.request",
    "from collections.abc import Awaitable, Callable, Mapping",
    "from dataclasses import dataclass, field, is_dataclass",
    "from datetime import datetime",
    "from enum import Enum",
    "from typing import Any, Protocol, Self, TypeVar"
  ];
  const typesImport = renderTypesImport(context);
  if (typesImport) {
    lines.push("", typesImport);
  }
  return lines.join("\n");
}
__name(renderModuleHeader, "renderModuleHeader");
function renderTypesImport(context) {
  const names = [];
  for (const proc of context.procs) {
    if (proc.inputTypeName && !names.includes(proc.inputTypeName)) {
      names.push(proc.inputTypeName);
    }
    if (proc.outputTypeName && !names.includes(proc.outputTypeName)) {
      names.push(proc.outputTypeName);
    }
  }
  if (names.length === 0) return void 0;
  const modulePath = context.options.typesImport || ".";
  const imports = names.map((name) => `    ${name},`).join("\n");
  return `from ${modulePath} import (
${imports}
)`;
}
__name(renderTypesImport, "renderTypesImport");
function renderFlavorFacade(flavor, context) {
  const sections = [
    renderRootBuilder(flavor),
    renderClientClass(flavor),
    renderRpcRegistryClass(flavor, context)
  ];
  for (const service of context.services) {
    sections.push(renderServiceClass(flavor, service));
    sections.push(renderProcRegistryClass(flavor, service));
  }
  for (const proc of context.procs) {
    sections.push(renderProcBuilder(flavor, proc));
  }
  return sections.join("\n\n\n");
}
__name(renderFlavorFacade, "renderFlavorFacade");
function serviceClassName(flavor, service) {
  return flavor.isAsync ? `Async${service.name}ServiceClient` : `${service.name}ServiceClient`;
}
__name(serviceClassName, "serviceClassName");
function procRegistryClassName(flavor, service) {
  return flavor.isAsync ? `_Async${service.name}Procs` : `_${service.name}Procs`;
}
__name(procRegistryClassName, "procRegistryClassName");
function builderClassName(flavor, proc) {
  const base = `${proc.rpcName}${pascal(proc.name)}Builder`;
  return flavor.isAsync ? `_Async${base}` : `_${base}`;
}
__name(builderClassName, "builderClassName");
function pascal(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}
__name(pascal, "pascal");
function fill(template, values) {
  let result = template;
  for (const token of Object.keys(values)) {
    result = result.split(token).join(values[token]);
  }
  return result;
}
__name(fill, "fill");
function renderRootBuilder(flavor) {
  const template = dedent2(
    /* python */
    `
    class __BUILDER__:
        """Fluent builder for configuring a generated RPC client."""

        def __init__(self, base_url: str) -> None:
            self._base_url = base_url
            self._adapter: Any = None
            self._header_providers: list[__HEADER_PROVIDER__] = []
            self._interceptors: list[__INTERCEPTOR__] = []
            self._retry_config: RetryConfig | None = None
            self._timeout_config: TimeoutConfig | None = None
            self._max_response_body_bytes: int = DEFAULT_MAX_RESPONSE_BODY_BYTES

        def with_adapter(self, adapter: __ADAPTER__) -> Self:
            """Sets the HTTP adapter used by the client."""
            self._adapter = adapter
            return self

        def with_http_adapter(self, adapter: __ADAPTER__) -> Self:
            """Alias for 'with_adapter'."""
            return self.with_adapter(adapter)

        def with_global_header(self, key: str, value: str) -> Self:
            """Adds a static header that will be sent with every request."""
            self._header_providers.append(
                lambda headers, k=key, v=value: headers.__setitem__(k, v)
            )
            return self

        def with_header(self, key: str, value: str) -> Self:
            """Alias for 'with_global_header'."""
            return self.with_global_header(key, value)

        def with_header_provider(self, provider: __HEADER_PROVIDER__) -> Self:
            """Adds a dynamic header provider that runs before every request attempt."""
            self._header_providers.append(provider)
            return self

        def with_global_header_provider(self, provider: __HEADER_PROVIDER__) -> Self:
            """Alias for 'with_header_provider'."""
            return self.with_header_provider(provider)

        def with_interceptor(self, interceptor: __INTERCEPTOR__) -> Self:
            """Adds an interceptor around generated client execution."""
            self._interceptors.append(interceptor)
            return self

        def with_global_retry_config(self, config: RetryConfig) -> Self:
            """Sets the global default retry policy for generated procedures."""
            self._retry_config = config
            return self

        def with_retry_config(self, config: RetryConfig) -> Self:
            """Alias for 'with_global_retry_config'."""
            return self.with_global_retry_config(config)

        def with_retries(
            self,
            max_attempts: int = 3,
            *,
            initial_delay: float = 0.0,
            max_delay: float = 0.0,
            delay_multiplier: float = 1.0,
            jitter: float = 0.2,
            should_retry: Any = None,
        ) -> Self:
            """Sets the global default retry policy from individual settings."""
            self._retry_config = RetryConfig(
                max_attempts=max_attempts,
                initial_delay=initial_delay,
                max_delay=max_delay,
                delay_multiplier=delay_multiplier,
                jitter=jitter,
                should_retry=should_retry,
            )
            return self

        def with_global_timeout_config(self, config: TimeoutConfig) -> Self:
            """Sets the global default timeout for generated procedures."""
            self._timeout_config = config
            return self

        def with_timeout_config(self, config: TimeoutConfig) -> Self:
            """Alias for 'with_global_timeout_config'."""
            return self.with_global_timeout_config(config)

        def with_timeout(self, timeout: Any) -> Self:
            """Sets the global timeout, in seconds or as a 'TimeoutConfig'."""
            self._timeout_config = (
                timeout if isinstance(timeout, TimeoutConfig) else TimeoutConfig(float(timeout))
            )
            return self

        def with_global_timeout(self, timeout: Any) -> Self:
            """Alias for 'with_timeout'."""
            return self.with_timeout(timeout)

        def with_max_response_body_bytes(self, max_bytes: int) -> Self:
            """Caps response body bytes accepted per call. Values <= 0 restore the 4 MiB default."""
            self._max_response_body_bytes = max_bytes
            return self

        def build(self) -> __CLIENT__:
            """Builds the configured client instance."""
            core = __CORE__(
                self._base_url,
                adapter=self._adapter,
                header_providers=self._header_providers,
                interceptors=self._interceptors,
                retry_config=self._retry_config,
                timeout_config=self._timeout_config,
                max_response_body_bytes=self._max_response_body_bytes,
            )
            return __CLIENT__(_core=core)


    def __FACTORY__(base_url: str) -> __BUILDER__:
        """Creates a new VDL HTTP RPC client builder."""
        return __BUILDER__(base_url)
  `
  );
  return fill(template.trim(), {
    __BUILDER__: flavor.builderClass,
    __CLIENT__: flavor.clientClass,
    __CORE__: flavor.coreType,
    __FACTORY__: flavor.factoryName,
    __ADAPTER__: flavor.adapterType,
    __HEADER_PROVIDER__: flavor.headerProviderType,
    __INTERCEPTOR__: flavor.interceptorType
  });
}
__name(renderRootBuilder, "renderRootBuilder");
function renderClientClass(flavor) {
  const sections = [
    `class ${flavor.clientClass}:`,
    `    """Main VDL HTTP RPC client exposing typed access to generated procedures."""`,
    "",
    "    def __init__(",
    "        self,",
    "        base_url: str | None = None,",
    "        *,",
    "        adapter: Any = None,",
    "        retry_config: RetryConfig | None = None,",
    "        timeout_config: TimeoutConfig | None = None,",
    "        max_response_body_bytes: int = DEFAULT_MAX_RESPONSE_BODY_BYTES,",
    `        _core: ${flavor.coreType} | None = None,`,
    "    ) -> None:",
    "        if _core is None:",
    "            if base_url is None:",
    `                raise ValueError("${flavor.clientClass} requires a base_url")`,
    `            _core = ${flavor.coreType}(`,
    "                base_url,",
    "                adapter=adapter,",
    "                retry_config=retry_config,",
    "                timeout_config=timeout_config,",
    "                max_response_body_bytes=max_response_body_bytes,",
    "            )",
    "        self._core = _core"
  ];
  sections.push(
    `        self._rpcs = ${flavor.rpcRegistryClass}(_core)`,
    "",
    "    @property",
    `    def rpcs(self) -> ${flavor.rpcRegistryClass}:`,
    "        return self._rpcs"
  );
  return sections.join("\n");
}
__name(renderClientClass, "renderClientClass");
function renderServiceClass(flavor, service) {
  const comments = buildPythonCommentLines({
    doc: service.doc,
    annotations: service.annotations,
    fallback: `Client-side access point for the ${service.name} RPC service and its defaults.`
  });
  const lines = [
    ...comments,
    `class ${serviceClassName(flavor, service)}(${flavor.serviceBase}):`,
    `    def __init__(self, core: ${flavor.coreType}) -> None:`,
    `        super().__init__(core, ${renderPythonLiteral(service.name)})`
  ];
  lines.push(
    `        self._procs = ${procRegistryClassName(flavor, service)}(core)`,
    "",
    "    @property",
    `    def procs(self) -> ${procRegistryClassName(flavor, service)}:`,
    "        return self._procs"
  );
  return lines.join("\n");
}
__name(renderServiceClass, "renderServiceClass");
function renderRpcRegistryClass(flavor, context) {
  const lines = [
    `class ${flavor.rpcRegistryClass}:`,
    `    """Registry exposing every generated HTTP RPC service."""`,
    "",
    `    def __init__(self, core: ${flavor.coreType}) -> None:`,
    "        self._core = core"
  ];
  for (const service of context.services) {
    const comments = buildPythonCommentLines({
      doc: service.doc,
      annotations: service.annotations,
      fallback: `Access the ${service.name} RPC service.`
    }).map((line) => `    ${line}`);
    lines.push(
      "",
      ...comments,
      `    def ${service.pythonName}(self) -> ${serviceClassName(flavor, service)}:`,
      `        return ${serviceClassName(flavor, service)}(self._core)`
    );
  }
  return lines.join("\n");
}
__name(renderRpcRegistryClass, "renderRpcRegistryClass");
function renderProcRegistryClass(flavor, service) {
  const lines = [
    `class ${procRegistryClassName(flavor, service)}:`,
    `    """Registry exposing every generated procedure builder for ${service.name}."""`,
    "",
    `    def __init__(self, core: ${flavor.coreType}) -> None:`,
    "        self._core = core"
  ];
  for (const proc of service.procs) {
    const comments = buildPythonCommentLines({
      doc: proc.doc,
      annotations: proc.annotations,
      fallback: `Creates a call builder for ${proc.rpcName}.${proc.name}.`
    }).map((line) => `    ${line}`);
    lines.push(
      "",
      ...comments,
      `    def ${proc.pythonName}(self) -> ${builderClassName(flavor, proc)}:`,
      `        return ${builderClassName(flavor, proc)}(self._core)`
    );
  }
  return lines.join("\n");
}
__name(renderProcRegistryClass, "renderProcRegistryClass");
function renderProcBuilder(flavor, proc) {
  var _a2;
  const comments = buildPythonCommentLines({
    doc: proc.doc,
    annotations: proc.annotations,
    fallback: `Executes ${proc.rpcName}.${proc.name}.`
  }).map((line) => `    ${line}`);
  const awaitPrefix = flavor.isAsync ? "await " : "";
  const asyncPrefix = flavor.isAsync ? "async " : "";
  const inputSignature = proc.inputTypeName ? `input: ${proc.inputTypeName} | Mapping[str, Any]` : "input: None = None";
  const returnType = (_a2 = proc.outputTypeName) != null ? _a2 : "None";
  const body = [];
  if (proc.inputTypeName) {
    body.push(
      `        typed_input = _validate_typed_input(input, ${proc.inputTypeName})`,
      `        envelope = ${awaitPrefix}self._call(typed_input)`
    );
  } else {
    body.push(`        envelope = ${awaitPrefix}self._call(None)`);
  }
  if (proc.outputTypeName) {
    body.push(
      `        return _decode_output(envelope, ${proc.outputTypeName}, ${renderPythonLiteral(proc.rpcName)}, ${renderPythonLiteral(proc.name)})`
    );
  } else {
    body.push("        return None");
  }
  return [
    `class ${builderClassName(flavor, proc)}(${flavor.builderBase}):`,
    `    def __init__(self, core: ${flavor.coreType}) -> None:`,
    `        super().__init__(core, ${renderPythonLiteral(proc.rpcName)}, ${renderPythonLiteral(proc.name)})`,
    "",
    ...comments,
    `    ${asyncPrefix}def execute(self, ${inputSignature}) -> ${returnType}:`,
    ...body
  ].join("\n");
}
__name(renderProcBuilder, "renderProcBuilder");
function publicClientNames(context) {
  const names = [
    "Annotation",
    "AsyncClient",
    "AsyncClientBuilder",
    "AsyncHeaderProvider",
    "AsyncHttpAdapter",
    "AsyncInterceptor",
    "AsyncInvoker",
    "AsyncRetryDecider",
    "Client",
    "ClientBuilder",
    "HttpRequest",
    "HttpResponse",
    "InvalidInputError",
    "InvalidOutputError",
    "NewAsyncClient",
    "NewClient",
    "ProcDefinition",
    "RequestInfo",
    "RetryConfig",
    "RetryDecisionContext",
    "StdlibAsyncHttpAdapter",
    "StdlibSyncHttpAdapter",
    "SyncHeaderProvider",
    "SyncHttpAdapter",
    "SyncInterceptor",
    "SyncInvoker",
    "SyncRetryDecider",
    "TimeoutConfig",
    "VDL_PATHS",
    "VDL_PROCS",
    "VdlError",
    "input_as"
  ];
  for (const service of context.services) {
    names.push(`${service.name}ServiceClient`);
    names.push(`Async${service.name}ServiceClient`);
  }
  return names.sort();
}
__name(publicClientNames, "publicClientNames");
function renderAllAssignment(names) {
  const entries = names.map((name) => `    ${JSON.stringify(name)},`).join("\n");
  return ["__all__ = [", entries, "]"].join("\n");
}
__name(renderAllAssignment, "renderAllAssignment");
function renderAllSection(context) {
  return renderAllAssignment(publicClientNames(context));
}
__name(renderAllSection, "renderAllSection");
function generateInitFile(context) {
  const names = publicClientNames(context);
  const imports = names.map((name) => `    ${name},`).join("\n");
  const content = [
    '"""Generated VDL HTTP RPC Python client package.',
    "",
    "The client implementation lives in `.client`; this package re-exports",
    "its curated public API for convenient imports.",
    '"""',
    "",
    "from .client import (",
    imports,
    ")",
    "",
    renderAllAssignment(names),
    ""
  ].join("\n");
  return { path: "__init__.py", content };
}
__name(generateInitFile, "generateInitFile");

// src/stages/emit/generate-files.ts
function generateFiles(context) {
  if (context.procs.length === 0) {
    return [];
  }
  return [generateClientFile(context), generateInitFile(context)];
}
__name(generateFiles, "generateFiles");

// src/shared/errors.ts
function requiredValue(value, message, position) {
  if (value === void 0 || value === null) {
    return fail(message, position);
  }
  return value;
}
__name(requiredValue, "requiredValue");

// src/shared/naming.ts
var PYTHON_KEYWORDS = /* @__PURE__ */ new Set([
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
  "yield"
]);
function toPythonIdentifier(name) {
  const snake = snakeCase(name);
  const escaped = PYTHON_KEYWORDS.has(snake) ? `${snake}_` : snake;
  return /^[0-9]/.test(escaped) ? `_${escaped}` : escaped;
}
__name(toPythonIdentifier, "toPythonIdentifier");
function toLowerFirst(value) {
  if (value.length === 0) return value;
  return value.charAt(0).toLowerCase() + value.slice(1);
}
__name(toLowerFirst, "toLowerFirst");
function toInlineTypeName(parentTypeName, fieldName) {
  return `${parentTypeName}${pascalCase(fieldName)}`;
}
__name(toInlineTypeName, "toInlineTypeName");
function isPythonModulePath(value) {
  return value.length > 0 && /^\.*([A-Za-z_][A-Za-z0-9_]*(\.[A-Za-z_][A-Za-z0-9_]*)*)?$/u.test(value);
}
__name(isPythonModulePath, "isPythonModulePath");

// src/stages/model/build-context.ts
function createGeneratorContext(options) {
  const schema = hoistAnonymousTypes(options.input.ir);
  const typeDefsByName = new Map(schema.types.map((t) => [t.name, t]));
  const services = [];
  for (const typeDef of schema.types) {
    if (!getAnnotation(typeDef.annotations, "httpRpc")) continue;
    services.push(buildServiceDescriptor(typeDef, typeDefsByName));
  }
  assertPythonNamesUnique(services);
  const procs = [];
  for (const service of services) procs.push(...service.procs);
  return {
    input: options.input,
    schema,
    options: options.generatorOptions,
    services,
    procs
  };
}
__name(createGeneratorContext, "createGeneratorContext");
function buildServiceDescriptor(typeDef, typeDefsByName) {
  var _a2;
  const procs = [];
  for (const field of (_a2 = typeDef.typeRef.objectFields) != null ? _a2 : []) {
    const proc = buildProcDescriptor(typeDef, field, typeDefsByName);
    if (proc) procs.push(proc);
  }
  const pythonName = toPythonIdentifier(typeDef.name);
  assertUsablePythonName(
    pythonName,
    `service ${JSON.stringify(typeDef.name)}`,
    typeDef.position
  );
  return {
    name: typeDef.name,
    pythonName,
    position: typeDef.position,
    doc: typeDef.doc,
    deprecated: deprecationNote(typeDef.annotations),
    annotations: typeDef.annotations.filter((a) => a.name !== "httpRpc"),
    procs
  };
}
__name(buildServiceDescriptor, "buildServiceDescriptor");
function buildProcDescriptor(serviceType, field, typeDefsByName) {
  if (!getAnnotation(field.annotations, "proc")) return void 0;
  const rpcPythonName = toPythonIdentifier(serviceType.name);
  const pythonName = toPythonIdentifier(field.name);
  assertUsablePythonName(
    pythonName,
    `procedure ${JSON.stringify(`${serviceType.name}.${field.name}`)}`,
    field.position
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
    inputTypeName: inputField ? resolvePayloadTypeName(inputField, procTypeName, "input") : void 0,
    outputTypeName: outputField ? resolvePayloadTypeName(outputField, procTypeName, "output") : void 0,
    position: field.position,
    doc: field.doc,
    deprecated: deprecationNote(field.annotations),
    annotations: field.annotations.filter((a) => a.name !== "proc")
  };
}
__name(buildProcDescriptor, "buildProcDescriptor");
function resolveProcFields(field, typeDefsByName) {
  var _a2, _b;
  if (field.typeRef.kind === "type") {
    const typeName = requiredValue(
      field.typeRef.typeName,
      `Procedure ${JSON.stringify(field.name)} references a named type without a name.`,
      field.position
    );
    const procType = requiredValue(
      typeDefsByName.get(typeName),
      `Procedure ${JSON.stringify(field.name)} references unknown hoisted type ${JSON.stringify(typeName)}.`,
      field.position
    );
    return (_a2 = procType.typeRef.objectFields) != null ? _a2 : [];
  }
  return (_b = field.typeRef.objectFields) != null ? _b : [];
}
__name(resolveProcFields, "resolveProcFields");
function resolvePayloadTypeName(payloadField, procTypeName, payloadName) {
  if (payloadField.typeRef.kind === "type" && payloadField.typeRef.typeName) {
    return payloadField.typeRef.typeName;
  }
  return toInlineTypeName(procTypeName, payloadName);
}
__name(resolvePayloadTypeName, "resolvePayloadTypeName");
function findField(fields, name) {
  return fields.find((field) => field.name === name);
}
__name(findField, "findField");
function deprecationNote(annotations) {
  var _a2;
  if (!isDeprecated(annotations)) return void 0;
  return (_a2 = getDeprecationMessage(annotations)) != null ? _a2 : "";
}
__name(deprecationNote, "deprecationNote");
function assertUsablePythonName(pythonName, description, position) {
  if (!pythonName || pythonName === "_") {
    fail(`Cannot derive a valid Python name for ${description}.`, position);
  }
}
__name(assertUsablePythonName, "assertUsablePythonName");
function assertPythonNamesUnique(services) {
  const serviceNames = /* @__PURE__ */ new Map();
  for (const service of services) {
    const existingService = serviceNames.get(service.pythonName);
    if (existingService) {
      fail(
        `Services ${JSON.stringify(existingService.name)} and ${JSON.stringify(service.name)} both convert to Python client attribute ${JSON.stringify(service.pythonName)}.`,
        service.position
      );
    }
    serviceNames.set(service.pythonName, service);
    const procNames = /* @__PURE__ */ new Set();
    for (const proc of service.procs) {
      if (procNames.has(proc.pythonName)) {
        fail(
          `Procedures in service ${JSON.stringify(service.name)} collide on Python attribute ${JSON.stringify(proc.pythonName)}.`,
          proc.position
        );
      }
      procNames.add(proc.pythonName);
    }
  }
}
__name(assertPythonNamesUnique, "assertPythonNamesUnique");

// node_modules/@varavel/vdl-plugin-sdk/dist/utils/options/get-option-string.js
function getOptionString(options, key, defaultValue) {
  const value = options === null || options === void 0 ? void 0 : options[key];
  return value === void 0 ? defaultValue : value;
}
__name(getOptionString, "getOptionString");

// src/stages/options/resolve.ts
function resolveGeneratorOptions(input) {
  const target = getOptionString(input.options, "target", "client").trim();
  assert(
    target === "client",
    `Invalid option "target" ${JSON.stringify(target)}. This plugin generates a client only; use "client" or omit the option.`
  );
  const typesImport = getOptionString(input.options, "typesImport", "").trim();
  assert(
    typesImport !== "",
    'Missing required option "typesImport". Use a Python module path such as "gen", "gen.types", or "..types" pointing to the output generated by varavelio/vdl-plugin-py.'
  );
  assert(
    isPythonModulePath(typesImport),
    `Invalid option "typesImport" ${JSON.stringify(typesImport)}. Use a Python module path such as "gen", "gen.types", or "..types".`
  );
  return { target: "client", typesImport };
}
__name(resolveGeneratorOptions, "resolveGeneratorOptions");

// src/generate.ts
function generate(input) {
  const generatorOptions = resolveGeneratorOptions(input);
  assertValidIrForHttpRpc(input.ir);
  const context = createGeneratorContext({ input, generatorOptions });
  return { files: generateFiles(context) };
}
__name(generate, "generate");

// src/index.ts
var generate2 = definePlugin((input) => generate(input));
