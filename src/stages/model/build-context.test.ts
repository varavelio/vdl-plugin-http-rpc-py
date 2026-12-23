import {
  annotation,
  field,
  objectType,
  pluginInput,
  primitiveType,
  schema,
  stringLiteral,
  typeDef,
} from "@varavel/vdl-plugin-sdk/testing";
import { describe, expect, it } from "vitest";
import { createGeneratorContext } from "./build-context";

function createInput() {
  return pluginInput({
    options: { typesImport: "gen" },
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
                  annotation("cache", stringLiteral("room")),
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
  });
}

describe("createGeneratorContext", () => {
  it("builds service and procedure descriptors with Python names", () => {
    const context = createGeneratorContext({
      input: createInput(),
      generatorOptions: { target: "client", typesImport: "gen" },
    });

    expect(context.services).toHaveLength(1);
    expect(context.services[0]?.name).toBe("Messages");
    expect(context.services[0]?.pythonName).toBe("messages");
    expect(context.procs).toHaveLength(2);

    const send = context.procs[0];
    expect(send?.name).toBe("sendMessage");
    expect(send?.pythonName).toBe("send_message");
    expect(send?.rpcRoute).toBe("messages");
    expect(send?.path).toBe("/messages/sendMessage");
    expect(send?.inputTypeName).toBe("MessagesSendMessageInput");
    expect(send?.outputTypeName).toBe("MessagesSendMessageOutput");
    expect(send?.annotations.map((a) => a.name)).toEqual(["cache"]);

    const ping = context.procs[1];
    expect(ping?.inputTypeName).toBeUndefined();
    expect(ping?.outputTypeName).toBeUndefined();
  });

  it("ignores types without the httpRpc annotation", () => {
    const input = pluginInput({
      ir: schema({
        types: [
          typeDef("User", objectType([field("id", primitiveType("string"))])),
        ],
      }),
    });
    const context = createGeneratorContext({
      input,
      generatorOptions: { target: "client", typesImport: "" },
    });
    expect(context.procs).toEqual([]);
  });
});
