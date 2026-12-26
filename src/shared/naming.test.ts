import { describe, expect, it } from "vitest";
import {
  isPythonModulePath,
  toInlineTypeName,
  toLowerFirst,
  toPythonIdentifier,
} from "./naming";

describe("python naming", () => {
  it("converts camelCase and PascalCase names to snake_case", () => {
    expect(toPythonIdentifier("getUser")).toBe("get_user");
    expect(toPythonIdentifier("Messages")).toBe("messages");
    expect(toPythonIdentifier("MyRpc")).toBe("my_rpc");
  });

  it("escapes Python keywords and leading digits", () => {
    expect(toPythonIdentifier("class")).toBe("class_");
    expect(toPythonIdentifier("from")).toBe("from_");
    expect(toPythonIdentifier("2fa")).toBe("_2fa");
  });

  it("applies only the lower-first route rule", () => {
    expect(toLowerFirst("Messages")).toBe("messages");
    expect(toLowerFirst("MyRPC")).toBe("myRPC");
    expect(toLowerFirst("")).toBe("");
  });

  it("derives inline type names like the models plugin", () => {
    expect(toInlineTypeName("Messages", "sendMessage")).toBe(
      "MessagesSendMessage",
    );
  });

  it("validates Python module paths", () => {
    expect(isPythonModulePath("gen")).toBe(true);
    expect(isPythonModulePath("gen.types")).toBe(true);
    expect(isPythonModulePath(".gen_types")).toBe(true);
    expect(isPythonModulePath("..gen.types")).toBe(true);
    expect(isPythonModulePath(".")).toBe(true);
    expect(isPythonModulePath("..")).toBe(true);
    expect(isPythonModulePath("gen-types")).toBe(false);
    expect(isPythonModulePath("gen..types")).toBe(false);
    expect(isPythonModulePath("..gen..types")).toBe(false);
    expect(isPythonModulePath("../gen_types")).toBe(false);
    expect(isPythonModulePath("gen.")).toBe(false);
    expect(isPythonModulePath("")).toBe(false);
  });
});
