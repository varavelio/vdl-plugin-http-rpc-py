import asyncio
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "helpers"))
from rpc_server import RpcTestServer, err, ok

from gen_types import CalculatorAddInput
from rpc_client.client import NewAsyncClient, NewClient, RetryConfig, VdlError


def main() -> None:
    routes = {
        "/rpc/calculator/add": lambda data, req: ok({"sum": data["a"] + data["b"]}),
        "/rpc/calculator/fail": lambda data, req: err("always", code="ALWAYS"),
    }

    # Transient HTTP 500s are retried with backoff until success.
    with RpcTestServer(routes, failures_before_success=2) as server:
        client = (
            NewClient(server.base_url())
            .with_retries(
                max_attempts=3, initial_delay=0.01, max_delay=0.05, jitter=0.0
            )
            .build()
        )
        result = (
            client.rpcs.calculator().procs.add().execute(CalculatorAddInput(a=2, b=2))
        )
        assert result.sum == 4
        assert server.count("/rpc/calculator/add") == 3

    with RpcTestServer(routes, failures_before_success=1) as server:

        async def run_async() -> None:
            async_client = (
                NewAsyncClient(server.base_url())
                .with_retry_config(
                    RetryConfig(max_attempts=2, initial_delay=0.01, jitter=0.0)
                )
                .build()
            )
            result = (
                await async_client.rpcs.calculator()
                .procs.add()
                .execute({"a": 1, "b": 1})
            )
            assert result.sum == 2

        asyncio.run(run_async())
        assert server.count("/rpc/calculator/add") == 2

    # A custom decider may also retry application errors.
    contexts: list[tuple[int, bool, str | None]] = []

    def decider(ctx) -> bool:
        contexts.append((ctx.attempt, ctx.default_retryable, ctx.error.code))
        return ctx.attempt < 2

    with RpcTestServer(routes) as server:
        client = NewClient(server.base_url()).build()
        try:
            client.rpcs.calculator().procs.fail().with_retry_config(
                RetryConfig(max_attempts=3, should_retry=decider)
            ).execute()
        except VdlError as error:
            assert error.code == "ALWAYS"
        else:
            raise AssertionError("expected VdlError")
        assert server.count("/rpc/calculator/fail") == 2
        assert contexts == [(1, False, "ALWAYS"), (2, False, "ALWAYS")]


main()
