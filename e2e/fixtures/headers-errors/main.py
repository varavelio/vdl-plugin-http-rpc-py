import asyncio
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "helpers"))
from rpc_server import RpcTestServer, ok

from gen_types import CalculatorAddInput
from rpc_client.client import NewAsyncClient, NewClient, VdlError


def main() -> None:
    def broken_provider(headers):
        raise RuntimeError("boom from provider")

    async def broken_async_provider(headers):
        raise RuntimeError("boom from async provider")

    routes = {
        "/rpc/calculator/add": lambda data, req: ok({"sum": data["a"] + data["b"]}),
    }
    with RpcTestServer(routes) as server:
        base = server.base_url()
        sync_client = NewClient(base).with_header_provider(broken_provider).build()
        try:
            sync_client.rpcs.calculator().procs.add().execute(
                CalculatorAddInput(a=1, b=2)
            )
        except VdlError as error:
            assert "boom from provider" in error.message
        else:
            raise AssertionError("expected VdlError")

        async def run_async() -> None:
            async_client = (
                NewAsyncClient(base).with_header_provider(broken_async_provider).build()
            )
            try:
                await (
                    async_client.rpcs.calculator().procs.add().execute({"a": 1, "b": 2})
                )
            except VdlError as error:
                assert "boom from async provider" in error.message
            else:
                raise AssertionError("expected VdlError")

        asyncio.run(run_async())
        # Provider failures abort before any HTTP request is sent.
        assert server.count() == 0


main()
