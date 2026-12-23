import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "helpers"))

from gen_types import CalculatorAddInput
from rpc_client.client import HttpResponse, NewClient, VdlError


class FakeSyncAdapter:
    def __init__(self) -> None:
        self.requests = []

    def send(self, request):
        self.requests.append(request)
        data = json.loads(request.body.decode())
        body = json.dumps(
            {"ok": True, "output": {"sum": data["a"] + data["b"]}}
        ).encode()
        return HttpResponse(
            status=200, headers={"content-type": "application/json"}, body=body
        )


class FlakyAdapter:
    def __init__(self) -> None:
        self.calls = 0

    def send(self, request):
        self.calls += 1
        raise ConnectionError("connection refused")


def main() -> None:
    adapter = FakeSyncAdapter()
    client = NewClient("http://fake/rpc").with_adapter(adapter).build()
    result = client.rpcs.calculator().procs.add().execute(CalculatorAddInput(a=7, b=8))
    assert result.sum == 15

    request = adapter.requests[0]
    assert request.method == "POST"
    assert request.url == "http://fake/rpc/calculator/add"
    assert request.headers["content-type"] == "application/json"
    assert json.loads(request.body.decode()) == {"a": 7, "b": 8}
    assert request.timeout == 30.0

    # Plain callables are accepted as adapters too.
    def callable_adapter(request):
        return HttpResponse(
            status=200, headers={}, body=b'{"ok": true, "output": {"sum": 1}}'
        )

    callable_client = (
        NewClient("http://fake/rpc").with_adapter(callable_adapter).build()
    )
    assert (
        callable_client.rpcs.calculator()
        .procs.add()
        .execute(CalculatorAddInput(a=0, b=1))
        .sum
        == 1
    )

    flaky = FlakyAdapter()
    failing = (
        NewClient("http://fake/rpc")
        .with_adapter(flaky)
        .with_retries(max_attempts=2, initial_delay=0.01, jitter=0.0)
        .build()
    )
    try:
        failing.rpcs.calculator().procs.add().execute(CalculatorAddInput(a=1, b=2))
    except VdlError as error:
        assert error.code == "TRANSPORT_ERROR"
        assert "connection refused" in error.message
    else:
        raise AssertionError("expected VdlError")
    assert flaky.calls == 2


main()
