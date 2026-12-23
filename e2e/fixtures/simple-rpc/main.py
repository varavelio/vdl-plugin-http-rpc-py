import asyncio
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "helpers"))
from rpc_server import RpcTestServer, ok

from gen_types import CalculatorAddInput, CalculatorAddOutput
from rpc_client.client import NewAsyncClient, NewClient


def main() -> None:
    routes = {
        "/rpc/calculator/add": lambda data, req: ok({"sum": data["a"] + data["b"]}),
    }
    with RpcTestServer(routes) as server:
        base = server.base_url()

        sync_client = NewClient(base).build()
        result = (
            sync_client.rpcs.calculator()
            .procs.add()
            .execute(CalculatorAddInput(a=10, b=32))
        )
        assert isinstance(result, CalculatorAddOutput)
        assert result.sum == 42

        second = sync_client.rpcs.calculator().procs.add().execute({"a": 1, "b": 2})
        assert second.sum == 3

        async def run_async() -> None:
            async_client = NewAsyncClient(base).build()
            result = (
                await async_client.rpcs.calculator()
                .procs.add()
                .execute(CalculatorAddInput(a=5, b=6))
            )
            assert result.sum == 11

        asyncio.run(run_async())

        first = server.requests[0]
        assert first.path == "/rpc/calculator/add"
        assert first.headers["content-type"] == "application/json"
        assert first.headers["accept"] == "application/json"
        assert first.json() == {"a": 10, "b": 32}
        assert server.count("/rpc/calculator/add") == 3


main()
