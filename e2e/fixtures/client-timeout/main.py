import asyncio
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "helpers"))
from rpc_server import RpcTestServer, ok

from gen_types import CalculatorAddInput
from rpc_client.client import NewAsyncClient, NewClient, VdlError


def main() -> None:
    routes = {
        "/rpc/calculator/add": lambda data, req: ok({"sum": data["a"] + data["b"]}),
    }
    with RpcTestServer(routes, delay=0.3) as server:
        base = server.base_url()

        impatient = NewClient(base).with_timeout(0.05).build()
        try:
            impatient.rpcs.calculator().procs.add().execute(
                CalculatorAddInput(a=1, b=2)
            )
        except VdlError as error:
            assert error.code == "REQUEST_TIMEOUT"
            assert error.category == "TimeoutError"
        else:
            raise AssertionError("expected timeout")

        patient = NewClient(base).with_timeout(2.0).build()
        assert (
            patient.rpcs.calculator()
            .procs.add()
            .execute(CalculatorAddInput(a=1, b=2))
            .sum
            == 3
        )

        async def run_async() -> None:
            async_impatient = NewAsyncClient(base).with_timeout(0.05).build()
            try:
                await (
                    async_impatient.rpcs.calculator()
                    .procs.add()
                    .execute({"a": 1, "b": 2})
                )
            except VdlError as error:
                assert error.code == "REQUEST_TIMEOUT"
            else:
                raise AssertionError("expected timeout")

        asyncio.run(run_async())


main()
