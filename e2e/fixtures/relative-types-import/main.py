import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "helpers"))
from rpc_server import RpcTestServer, ok

from gen.apps.services.billing.rpc_client import NewClient
from gen.libs.contracts.python_models import CalculatorAddInput


def main() -> None:
    client_py = Path("gen/apps/services/billing/rpc_client/client.py")
    assert "from .....libs.contracts.python_models import (" in client_py.read_text()
    models_init = Path("gen/libs/contracts/python_models/__init__.py")
    assert "CalculatorAddInput" in models_init.read_text()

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
