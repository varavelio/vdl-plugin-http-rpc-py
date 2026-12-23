import asyncio
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "helpers"))
from rpc_server import RpcTestServer, ok

from gen_types import JobsStartInput
from rpc_client.client import NewAsyncClient, NewClient


def main() -> None:
    routes = {
        "/rpc/jobs/start": lambda data, req: ok(),
        "/rpc/jobs/status": lambda data, req: ok({"running": True}),
        "/rpc/jobs/reset": lambda data, req: ok(),
    }
    with RpcTestServer(routes) as server:
        base = server.base_url()
        client = NewClient(base).build()

        assert (
            client.rpcs.jobs().procs.start().execute(JobsStartInput(job_id="j-1"))
            is None
        )
        assert client.rpcs.jobs().procs.status().execute().running is True
        assert server.requests[1].json() == {}
        assert client.rpcs.jobs().procs.reset().execute() is None

        async def run_async() -> None:
            async_client = NewAsyncClient(base).build()
            assert (
                await async_client.rpcs.jobs().procs.start().execute({"jobId": "j-2"})
                is None
            )
            assert await async_client.rpcs.jobs().procs.reset().execute() is None

        asyncio.run(run_async())


main()
