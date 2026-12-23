import asyncio
import sys
from datetime import datetime, timezone
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "helpers"))
from rpc_server import RpcTestServer, ok

from gen_types import EchoSendInput
from rpc_client.client import NewAsyncClient, NewClient


def main() -> None:
    routes = {"/rpc/echo/send": lambda data, req: ok(data)}
    with RpcTestServer(routes) as server:
        base = server.base_url()
        payload = EchoSendInput(
            s="text",
            i=-42,
            f=2.5,
            b=True,
            dt=datetime(2026, 5, 1, 12, 30, tzinfo=timezone.utc),
        )
        client = NewClient(base).build()
        result = client.rpcs.echo().procs.send().execute(payload)
        assert result.s == "text"
        assert result.i == -42
        assert result.f == 2.5
        assert result.b is True
        assert result.dt == datetime(2026, 5, 1, 12, 30, tzinfo=timezone.utc)

        async def run_async() -> None:
            async_client = NewAsyncClient(base).build()
            result = await async_client.rpcs.echo().procs.send().execute(payload)
            assert result.i == -42

        asyncio.run(run_async())


main()
