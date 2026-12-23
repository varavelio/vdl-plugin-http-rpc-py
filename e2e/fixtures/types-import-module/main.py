import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "helpers"))
from rpc_server import RpcTestServer, ok

from rpc_client.client import NewClient


def main() -> None:
    source = Path("rpc_client/client.py").read_text()
    assert "from gen_types.types import (" in source

    routes = {
        "/rpc/calculator/add": lambda data, req: ok({"sum": data["a"] + data["b"]}),
    }
    with RpcTestServer(routes) as server:
        client = NewClient(server.base_url()).build()
        assert client.rpcs.calculator().procs.add().execute({"a": 3, "b": 4}).sum == 7


main()
