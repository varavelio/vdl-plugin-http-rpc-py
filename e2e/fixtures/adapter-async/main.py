import asyncio
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "helpers"))

from rpc_client.client import (
    HttpResponse,
    NewAsyncClient,
    NewClient,
    VdlError,
)


class FakeAsyncAdapter:
    def __init__(self) -> None:
        self.requests = []

    async def send(self, request):
        self.requests.append(request)
        data = json.loads(request.body.decode())
        body = json.dumps(
            {"ok": True, "output": {"sum": data["a"] * data["b"]}}
        ).encode()
        return HttpResponse(status=200, headers={}, body=body)


class FakeSyncAdapter:
    def send(self, request):
        return HttpResponse(
            status=200, headers={}, body=b'{"ok": true, "output": {"sum": 3}}'
        )


async def main() -> None:
    adapter = FakeAsyncAdapter()
    client = NewAsyncClient("http://fake/rpc").with_adapter(adapter).build()
    result = await client.rpcs.calculator().procs.add().execute({"a": 6, "b": 7})
    assert result.sum == 42
    assert adapter.requests[0].url == "http://fake/rpc/calculator/add"

    # A synchronous adapter also works behind the async client.
    sync_backed = (
        NewAsyncClient("http://fake/rpc").with_adapter(FakeSyncAdapter()).build()
    )
    assert (
        await sync_backed.rpcs.calculator().procs.add().execute({"a": 1, "b": 2})
    ).sum == 3

    # An async callable works as an adapter.
    async def callable_adapter(request):
        return HttpResponse(
            status=200, headers={}, body=b'{"ok": true, "output": {"sum": 9}}'
        )

    callable_client = (
        NewAsyncClient("http://fake/rpc").with_adapter(callable_adapter).build()
    )
    assert (
        await callable_client.rpcs.calculator().procs.add().execute({"a": 4, "b": 5})
    ).sum == 9

    # Using an async adapter with the sync client fails clearly.
    sync_client = NewClient("http://fake/rpc").with_adapter(FakeAsyncAdapter()).build()
    try:
        sync_client.rpcs.calculator().procs.add().execute({"a": 1, "b": 2})
    except VdlError as error:
        assert error.code == "TRANSPORT_ERROR"
        assert "Async HTTP adapter" in error.message
    else:
        raise AssertionError("expected VdlError")


asyncio.run(main())
