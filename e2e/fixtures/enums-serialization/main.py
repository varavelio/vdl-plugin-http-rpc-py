import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "helpers"))
from rpc_server import RpcTestServer, ok

from gen_types import Priority, Role, TeamsInspectInputFallback, TeamsInspectInput
from rpc_client.client import NewClient


def main() -> None:
    routes = {"/rpc/teams/inspect": lambda data, req: ok(data)}
    with RpcTestServer(routes) as server:
        client = NewClient(server.base_url()).build()
        payload = TeamsInspectInput(
            roles=[Role.ADMIN, Role.VIEWER],
            scores={"main": Priority.HIGH},
            fallback=TeamsInspectInputFallback(role=Role.VIEWER),
        )
        result = client.rpcs.teams().procs.inspect().execute(payload)
        assert result.roles == [Role.ADMIN, Role.VIEWER]
        assert result.scores == {"main": Priority.HIGH}
        assert result.fallback.role is Role.VIEWER
        assert server.requests[0].json() == {
            "roles": ["admin", "viewer"],
            "scores": {"main": 2},
            "fallback": {"role": "viewer"},
        }


main()
