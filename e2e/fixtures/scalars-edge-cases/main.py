import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "helpers"))
from rpc_server import RpcTestServer, ok

from gen_types import ScalarsSendInput, ScalarsSendOutput
from rpc_client.client import NewClient


def main() -> None:
    routes = {"/rpc/scalars/send": lambda data, req: ok(data)}
    with RpcTestServer(routes) as server:
        client = NewClient(server.base_url()).build()
        payload = ScalarsSendInput(
            text="héllo 🌍",
            count=0,
            ratio=0.0,
            flag=False,
            items=[],
            big=9007199254740993,
        )
        result = client.rpcs.scalars().procs.send().execute(payload)
        assert result == ScalarsSendOutput(
            text="héllo 🌍",
            count=0,
            ratio=0.0,
            flag=False,
            items=[],
            big=9007199254740993,
        )
        assert server.requests[0].json()["text"] == "héllo 🌍"

        empty = (
            client.rpcs.scalars()
            .procs.send()
            .execute(
                ScalarsSendInput(
                    text="", count=-1, ratio=-0.5, flag=True, items=["", "x"], big=0
                )
            )
        )
        assert empty.text == ""
        assert empty.items == ["", "x"]


main()
