import asyncio
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "helpers"))
from rpc_server import RpcTestServer, err

from gen_types import CalculatorDivideInput
from rpc_client.client import NewAsyncClient, NewClient, VdlError


def main() -> None:
    routes = {
        "/rpc/calculator/divide": lambda data, req: err("Division by zero"),
    }
    with RpcTestServer(routes) as server:
        base = server.base_url()
        client = NewClient(base).build()
        try:
            client.rpcs.calculator().procs.divide().execute(
                CalculatorDivideInput(a=1, b=0)
            )
        except VdlError as error:
            assert error.message == "Division by zero"
            assert error.category is None
            assert error.code is None
            assert error.details is None
        else:
            raise AssertionError("expected VdlError")

        async def run_async() -> None:
            async_client = NewAsyncClient(base).build()
            try:
                await (
                    async_client.rpcs.calculator()
                    .procs.divide()
                    .execute({"a": 1, "b": 0})
                )
            except VdlError as error:
                assert error.message == "Division by zero"
            else:
                raise AssertionError("expected VdlError")

        asyncio.run(run_async())


main()
