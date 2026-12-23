import asyncio
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "helpers"))
from rpc_server import RpcTestServer, ok

from gen_types import CalculatorAddInput
from rpc_client.client import NewAsyncClient, NewClient


def main() -> None:
    counter = {"n": 0}

    def sync_provider(headers):
        counter["n"] += 1
        headers["x-counter"] = str(counter["n"])

    async def async_provider(headers):
        counter["n"] += 1
        headers["x-counter"] = str(counter["n"])

    routes = {
        "/rpc/calculator/add": lambda data, req: ok({"sum": data["a"] + data["b"]}),
    }
    with RpcTestServer(routes) as server:
        base = server.base_url()
        sync_client = NewClient(base).with_header_provider(sync_provider).build()
        sync_client.rpcs.calculator().procs.add().execute(CalculatorAddInput(a=1, b=2))

        async def run_async() -> None:
            async_client = (
                NewAsyncClient(base).with_header_provider(async_provider).build()
            )
            await (
                async_client.rpcs.calculator()
                .procs.add()
                .execute(CalculatorAddInput(a=3, b=4))
            )

        asyncio.run(run_async())
        assert server.header("x-counter", index=0) == "1"
        assert server.header("x-counter", index=1) == "2"


main()
