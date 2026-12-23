import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "helpers"))
from rpc_server import RpcTestServer, ok

from gen_types import CalculatorAddInput
from rpc_client.client import NewClient, RetryConfig, TimeoutConfig, VdlError


def main() -> None:
    routes = {
        "/rpc/calculator/add": lambda data, req: ok({"sum": data["a"] + data["b"]}),
    }
    payload = CalculatorAddInput(a=1, b=2)

    # Service-level retry policy overrides the global single-attempt policy.
    with RpcTestServer(routes, failures_before_success=2) as server:
        client = NewClient(server.base_url()).build()
        client.rpcs.calculator().with_retries(
            max_attempts=3, initial_delay=0.01, jitter=0.0
        )
        assert client.rpcs.calculator().procs.add().execute(payload).sum == 3
        assert server.count() == 3

    # Procedure timeout overrides the service timeout.
    with RpcTestServer(routes, delay=0.15) as server:
        client = NewClient(server.base_url()).build()
        client.rpcs.calculator().with_timeout_config(TimeoutConfig(0.05))

        try:
            client.rpcs.calculator().procs.add().execute(payload)
        except VdlError as error:
            assert error.code == "REQUEST_TIMEOUT"
        else:
            raise AssertionError("expected timeout")

        result = client.rpcs.calculator().procs.add().with_timeout(2.0).execute(payload)
        assert result.sum == 3

    # Procedure retry config overrides the service retry config.
    with RpcTestServer(routes, failures_before_success=1) as server:
        client = NewClient(server.base_url()).build()
        client.rpcs.calculator().with_retry_config(RetryConfig(max_attempts=1))
        result = (
            client.rpcs.calculator()
            .procs.add()
            .with_retry_config(
                RetryConfig(max_attempts=2, initial_delay=0.01, jitter=0.0)
            )
            .execute(payload)
        )
        assert result.sum == 3
        assert server.count() == 2


main()
