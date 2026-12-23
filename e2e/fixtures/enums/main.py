import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "helpers"))
from rpc_server import RpcTestServer, ok

from gen_types import Priority, Role, UsersCreateInput
from rpc_client.client import NewClient


def main() -> None:
    routes = {"/rpc/users/create": lambda data, req: ok(data)}
    with RpcTestServer(routes) as server:
        client = NewClient(server.base_url()).build()
        result = (
            client.rpcs.users()
            .procs.create()
            .execute(UsersCreateInput(role=Role.ADMIN, priority=Priority.HIGH))
        )
        assert result.role is Role.ADMIN
        assert result.priority is Priority.HIGH
        assert server.requests[0].json() == {"role": "admin", "priority": 2}


main()
