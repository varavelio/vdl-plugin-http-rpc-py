import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "helpers"))
from rpc_server import RpcTestServer, ok

from rpc_client.client import InvalidOutputError, NewClient


def main() -> None:
    routes = {
        "/rpc/users/current": lambda data, req: ok({"role": "superuser"}),
    }
    with RpcTestServer(routes) as server:
        client = NewClient(server.base_url()).build()
        try:
            client.rpcs.users().procs.current().execute()
        except InvalidOutputError as error:
            assert error.code == "INVALID_OUTPUT"
            assert "Users.current" in error.message
        else:
            raise AssertionError("expected InvalidOutputError")


main()
