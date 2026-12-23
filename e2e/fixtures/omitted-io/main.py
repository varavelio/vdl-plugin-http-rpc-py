import asyncio
import sys
from datetime import datetime, timezone
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "helpers"))
from rpc_server import RpcTestServer, ok

from gen_types import MaintenanceClearCacheInput
from rpc_client.client import NewAsyncClient, NewClient


def main() -> None:
    routes = {
        "/rpc/maintenance/ping": lambda data, req: ok(),
        "/rpc/maintenance/clearCache": lambda data, req: ok(),
        "/rpc/maintenance/rotateKeys": lambda data, req: ok(
            {"rotatedAt": "2026-01-01T00:00:00Z"}
        ),
    }
    with RpcTestServer(routes) as server:
        base = server.base_url()
        client = NewClient(base).build()

        assert client.rpcs.maintenance().procs.ping().execute() is None
        assert server.requests[0].json() == {}

        cleared = (
            client.rpcs.maintenance()
            .procs.clear_cache()
            .execute(MaintenanceClearCacheInput(namespace="users"))
        )
        assert cleared is None
        assert server.requests[1].json() == {"namespace": "users"}

        rotated = client.rpcs.maintenance().procs.rotate_keys().execute()
        assert isinstance(rotated.rotated_at, datetime)
        assert rotated.rotated_at == datetime(2026, 1, 1, tzinfo=timezone.utc)

        async def run_async() -> None:
            async_client = NewAsyncClient(base).build()
            assert await async_client.rpcs.maintenance().procs.ping().execute() is None
            rotated = (
                await async_client.rpcs.maintenance().procs.rotate_keys().execute()
            )
            assert rotated.rotated_at.year == 2026

        asyncio.run(run_async())


main()
