import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "helpers"))
from rpc_server import RpcTestServer, ok

from gen_types import CalculatorAddInput
from rpc_client.client import NewClient


def main() -> None:
    state = {"token": "token-1"}
    seen_info: list[tuple[str, str, object]] = []

    def token_provider(headers):
        headers["authorization"] = f"Bearer {state['token']}"

    def interceptor(info, nxt):
        seen_info.append((info.rpc_name, info.proc_name, info.input))
        info.headers["x-from-interceptor"] = "yes"
        return nxt(info)

    routes = {
        "/rpc/calculator/add": lambda data, req: ok({"sum": data["a"] + data["b"]}),
    }
    with RpcTestServer(routes) as server:
        client = (
            NewClient(server.base_url())
            .with_header_provider(token_provider)
            .with_interceptor(interceptor)
            .build()
        )
        client.rpcs.calculator().procs.add().execute(CalculatorAddInput(a=1, b=1))
        state["token"] = "token-2"
        client.rpcs.calculator().procs.add().execute(CalculatorAddInput(a=2, b=2))

        assert server.header("authorization", index=0) == "Bearer token-1"
        assert server.header("authorization", index=1) == "Bearer token-2"
        assert server.header("x-from-interceptor", index=1) == "yes"

    assert seen_info[0][0] == "Calculator"
    assert seen_info[0][1] == "add"
    assert seen_info[0][2] == CalculatorAddInput(a=1, b=1)


main()
