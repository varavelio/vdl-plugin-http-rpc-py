import asyncio
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "helpers"))
from rpc_server import RpcTestServer, ok

from rpc_client.client import NewAsyncClient


async def main() -> None:
    routes = {
        "/rpc/calculator/add": lambda data, req: ok({"sum": data["a"] + data["b"]}),
    }
    with RpcTestServer(routes, delay=0.4) as server:
        client = NewAsyncClient(server.base_url()).build()
        task = asyncio.create_task(
            client.rpcs.calculator().procs.add().execute({"a": 1, "b": 2})
        )
        await asyncio.sleep(0.05)
        task.cancel()
        try:
            await task
        except asyncio.CancelledError:
            pass
        else:
            raise AssertionError("expected CancelledError")
        assert server.count("/rpc/calculator/add") == 1


asyncio.run(main())
