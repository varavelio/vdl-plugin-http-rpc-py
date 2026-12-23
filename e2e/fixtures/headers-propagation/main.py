import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "helpers"))
from rpc_server import RpcTestServer, ok

from gen_types import CalculatorAddInput
from rpc_client.client import NewClient


def main() -> None:
    routes = {
        "/rpc/calculator/add": lambda data, req: ok({"sum": data["a"] + data["b"]}),
    }
    with RpcTestServer(routes) as server:
        client = (
            NewClient(server.base_url())
            .with_global_header("x-global", "g")
            .with_global_header("x-level", "global")
            .build()
        )
        result = (
            client.rpcs.calculator()
            .with_header("x-service", "s")
            .with_header("x-level", "service")
            .procs.add()
            .with_header("x-proc", "p")
            .with_header("x-level", "proc")
            .execute(CalculatorAddInput(a=1, b=2))
        )
        assert result.sum == 3
        request = server.requests[0]
        assert request.headers["x-global"] == "g"
        assert request.headers["x-service"] == "s"
        assert request.headers["x-proc"] == "p"
        # Later (more specific) providers win over earlier ones.
        assert request.headers["x-level"] == "proc"


main()
