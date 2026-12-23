import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "helpers"))
from rpc_server import RpcTestServer, err

from gen_types import CalculatorAddInput
from rpc_client.client import NewClient, VdlError


def main() -> None:
    def add(data, req):
        # Unknown envelope members are tolerated for forward compatibility.
        return {
            "ok": True,
            "output": {"sum": data["a"] + data["b"]},
            "traceId": "trace-123",
            "meta": {"future": True},
        }

    def fail(data, req):
        envelope = err("Boom", code="BOOM", details={"hint": "retry later"})
        envelope["traceId"] = "trace-124"
        return envelope

    routes = {
        "/rpc/calculator/add": add,
        "/rpc/calculator/fail": fail,
    }
    with RpcTestServer(routes) as server:
        client = NewClient(server.base_url()).build()
        assert (
            client.rpcs.calculator()
            .procs.add()
            .execute(CalculatorAddInput(a=4, b=5))
            .sum
            == 9
        )

        try:
            client.rpcs.calculator().procs.fail().execute()
        except VdlError as error:
            assert error.code == "BOOM"
            assert error.details == {"hint": "retry later"}
        else:
            raise AssertionError("expected VdlError")


main()
