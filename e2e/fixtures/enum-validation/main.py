import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "helpers"))
from rpc_server import RpcTestServer, ok

from gen_types import Role, UsersCreateInput
from rpc_client.client import InvalidInputError, NewClient


def main() -> None:
    routes = {"/rpc/users/create": lambda data, req: ok(data)}
    with RpcTestServer(routes) as server:
        client = NewClient(server.base_url()).build()

        valid = (
            client.rpcs.users()
            .procs.create()
            .execute(UsersCreateInput(role=Role.VIEWER))
        )
        assert valid.role is Role.VIEWER

        # A typed object carrying a raw invalid enum value is rejected by
        # client-side validation before anything reaches the server.
        try:
            client.rpcs.users().procs.create().execute(UsersCreateInput(role="bogus"))
        except InvalidInputError as error:
            assert error.code == "INVALID_INPUT"
            assert error.category == "ValidationError"
        else:
            raise AssertionError("expected InvalidInputError")

        assert server.count() == 1


main()
