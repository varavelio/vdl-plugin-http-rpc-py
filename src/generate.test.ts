import {
  annotation,
  field,
  objectLiteral,
  objectType,
  pluginInput,
  primitiveType,
  schema,
  stringLiteral,
  typeDef,
} from "@varavel/vdl-plugin-sdk/testing";
import { describe, expect, it } from "vitest";
import { generate } from "./generate";

function createBaseInput() {
  return pluginInput({
    ir: schema({
      types: [
        typeDef(
          "Messages",
          objectType([
            field(
              "sendMessage",
              objectType([
                field(
                  "input",
                  objectType([
                    field("roomId", primitiveType("string")),
                    field("text", primitiveType("string")),
                  ]),
                ),
                field(
                  "output",
                  objectType([field("accepted", primitiveType("bool"))]),
                ),
              ]),
              {
                annotations: [
                  annotation("proc"),
                  annotation(
                    "cache",
                    objectLiteral({ scope: stringLiteral("room") }),
                  ),
                ],
              },
            ),
            field("ping", objectType([]), {
              annotations: [annotation("proc")],
            }),
          ]),
          { annotations: [annotation("httpRpc")] },
        ),
      ],
    }),
    options: { typesImport: "gen.types" },
  });
}

function fileContent(
  output: ReturnType<typeof generate>,
  path: string,
): string {
  const file = output.files?.find((candidate) => candidate.path === path);
  if (!file) throw new Error(`Missing generated file ${path}`);
  return file.content;
}

describe("generate", () => {
  it("generates a Python client module", () => {
    const output = generate(createBaseInput());
    expect(output.errors).toBeUndefined();
    expect(output.files?.map((file) => file.path)).toEqual([
      "client.py",
      "__init__.py",
    ]);

    const initContent = fileContent(output, "__init__.py");
    expect(initContent).toContain("from .client import (");
    expect(initContent).toContain("    NewClient,");
    expect(initContent).toContain("    VdlError,");
    expect(initContent).toContain("    VDL_PROCS,");
    expect(initContent).toContain("    MessagesServiceClient,");
    expect(initContent).not.toContain("UrllibSyncHttpAdapter");
    expect(initContent).not.toContain("DEFAULT_MAX_RESPONSE_BODY_BYTES");
    expect(initContent).not.toContain('"as_error"');

    const content = fileContent(output, "client.py");
    expect(content).toContain("from gen.types import (");
    expect(content).toContain("MessagesSendMessageInput,");
    expect(content).toContain("MessagesSendMessageOutput,");
    expect(content).toContain('"/messages/sendMessage"');
    expect(content).toContain("class Client:");
    expect(content).toContain("class AsyncClient:");
    expect(content).toContain("def NewClient(base_url: str)");
    expect(content).toContain("def NewAsyncClient(base_url: str)");
    expect(content).toContain("class MessagesServiceClient");
    expect(content).toContain("class _RpcRegistry:");
    expect(content).toContain("def rpcs(self)");
    expect(content).toContain("def messages(self) -> MessagesServiceClient:");
    expect(content).toContain("class _MessagesProcs:");
    expect(content).toContain("def procs(self)");
    expect(content).toContain("def send_message(self)");
    expect(content).not.toContain("self._messages = MessagesServiceClient");
    expect(content).toContain("async def execute");
    expect(content).toContain("class StdlibSyncHttpAdapter");
    expect(content).toContain("class StdlibAsyncHttpAdapter");
    expect(content).toContain("class SyncHttpAdapter(Protocol)");
    expect(content).toContain("cache");
    expect(content).not.toContain("VDLProcedures");
    expect(content).not.toContain("_ProcRegistry");
    expect(content).not.toContain("messages_send_message");
    expect(content).not.toContain("class Server");
  });

  it("uses a relative typesImport exactly as provided", () => {
    const input = createBaseInput();
    input.options = { typesImport: "..gen.types" };
    const content = fileContent(generate(input), "client.py");
    expect(content).toContain("from ..gen.types import (");
  });

  it("throws when typesImport is omitted", () => {
    expect(() =>
      generate({
        ...createBaseInput(),
        options: {},
      }),
    ).toThrowError('Missing required option "typesImport"');
  });

  it("emits no files when the schema has no RPC procs", () => {
    const output = generate(
      pluginInput({
        options: { typesImport: "gen" },
        ir: schema({
          types: [
            typeDef("User", objectType([field("id", primitiveType("string"))])),
          ],
        }),
      }),
    );
    expect(output.files).toEqual([]);
  });

  it("throws SDK RPC validation errors before modeling", () => {
    expect(() =>
      generate(
        pluginInput({
          ir: schema({
            types: [
              typeDef(
                "Broken",
                objectType([
                  field(
                    "oops",
                    objectType([field("input", primitiveType("string"))]),
                    { annotations: [annotation("proc")] },
                  ),
                ]),
                { annotations: [annotation("httpRpc")] },
              ),
            ],
          }),
          options: { typesImport: "gen" },
        }),
      ),
    ).toThrowError(
      'Field "input" in operation "Broken.oops" must be an inline object type when present.',
    );
  });
});
