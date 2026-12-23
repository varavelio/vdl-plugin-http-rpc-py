import asyncio
import dataclasses
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "helpers"))
from rpc_server import RpcTestServer, err, ok

from gen_types import CalculatorAddInput
from rpc_client.client import NewAsyncClient, NewClient, VdlError


def main() -> None:
    routes = {
        "/rpc/calculator/add": lambda data, req: ok({"sum": data["a"] + data["b"]}),
        "/rpc/calculator/fail": lambda data, req: err("nope", code="NOPE"),
    }

    order: list[str] = []

    def first(info, nxt):
        order.append("first-before")
        typed = info.input_as(CalculatorAddInput)
        assert typed is not None and typed.a == 1
        result = nxt(dataclasses.replace(info, input={"a": 10, "b": 5}))
        order.append("first-after")
        return result

    def second(info, nxt):
        order.append("second")
        return nxt(info)

    def recover(info, nxt):
        try:
            return nxt(info)
        except VdlError:
            return {"ok": True, "output": {"sum": -1}}

    with RpcTestServer(routes) as server:
        base = server.base_url()
        client = (
            NewClient(base).with_interceptor(first).with_interceptor(second).build()
        )
        result = (
            client.rpcs.calculator().procs.add().execute(CalculatorAddInput(a=1, b=2))
        )
        assert result.sum == 15
        assert order == ["first-before", "second", "first-after"]

        recovering = NewClient(base).with_interceptor(recover).build()
        assert recovering.rpcs.calculator().procs.fail().execute().sum == -1

        async def run_async() -> None:
            async def async_first(info, nxt):
                return await nxt(info)

            async_client = NewAsyncClient(base).with_interceptor(async_first).build()
            result = (
                await async_client.rpcs.calculator()
                .procs.add()
                .execute({"a": 2, "b": 3})
            )
            assert result.sum == 5

        asyncio.run(run_async())


main()
