import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "helpers"))
from rpc_server import RpcTestServer, ok

from gen_types import CalculatorAddInput
from rpc_client.client import VDL_PATHS, VDL_PROCS, NewClient


def main() -> None:
    assert VDL_PATHS == {
        "Messages": {"send": "/messages/send", "ping": "/messages/ping"},
        "Calculator": {"add": "/calculator/add"},
    }

    by_key = {(p.rpc_name, p.name): p for p in VDL_PROCS}
    assert len(by_key) == 3

    send = by_key[("Messages", "send")]
    assert send.rpc_route == "messages"
    assert send.path == "/messages/send"
    assert send.has_input is True
    assert send.has_output is True
    assert [(a.name, a.argument) for a in send.annotations] == [("cache", "room")]

    ping = by_key[("Messages", "ping")]
    assert ping.has_input is False
    assert ping.has_output is False
    assert ping.annotations == ()

    routes = {
        "/rpc/calculator/add": lambda data, req: ok({"sum": data["a"] + data["b"]}),
        "/rpc/messages/send": lambda data, req: ok({"accepted": True}),
        "/rpc/messages/ping": lambda data, req: ok(),
    }
    with RpcTestServer(routes) as server:
        client = NewClient(server.base_url()).build()
        assert (
            client.rpcs.calculator()
            .procs.add()
            .execute(CalculatorAddInput(a=2, b=3))
            .sum
            == 5
        )
        assert client.rpcs.messages().procs.ping().execute() is None


main()
