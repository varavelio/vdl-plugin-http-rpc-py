import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "helpers"))
from rpc_server import RpcTestServer, ok

from gen import CalculatorAddInput
from gen.rpc_client import NewClient


def main() -> None:
    # Models and client are separate packages with their own __init__.py;
    # nesting the client inside the models folder must not clobber either.
    assert "CalculatorAddInput" in Path("gen/__init__.py").read_text()
    assert "from .client import" in Path("gen/rpc_client/__init__.py").read_text()

    routes = {
        "/rpc/calculator/add": lambda data, req: ok({"sum": data["a"] + data["b"]}),
    }
    with RpcTestServer(routes) as server:
        client = NewClient(server.base_url()).build()
        result = (
            client.rpcs.calculator().procs.add().execute(CalculatorAddInput(a=6, b=7))
        )
        assert result.sum == 13


main()
