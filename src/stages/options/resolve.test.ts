import * as irb from "@varavel/vdl-plugin-sdk/testing";
import { describe, expect, it } from "vitest";
import { resolveGeneratorOptions } from "./resolve";

describe("resolveGeneratorOptions", () => {
  it("resolves client defaults", () => {
    expect(resolveGeneratorOptions(irb.pluginInput())).toEqual({
      target: "client",
      typesImport: "",
    });
  });

  it("accepts a typesImport module path", () => {
    expect(
      resolveGeneratorOptions(
        irb.pluginInput({ options: { typesImport: "gen.types" } }),
      ),
    ).toEqual({ target: "client", typesImport: "gen.types" });
  });

  it("rejects the server target because this plugin is client-only", () => {
    expect(() =>
      resolveGeneratorOptions(
        irb.pluginInput({ options: { target: "server" } }),
      ),
    ).toThrowError('Invalid option "target" "server"');
  });

  it("rejects invalid typesImport paths", () => {
    expect(() =>
      resolveGeneratorOptions(
        irb.pluginInput({ options: { typesImport: "gen-types" } }),
      ),
    ).toThrowError('Invalid option "typesImport" "gen-types"');
  });
});
