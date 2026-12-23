import sys
from datetime import datetime, timezone
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "helpers"))
from rpc_server import RpcTestServer, ok

from gen_types import UsersCreateInput
from rpc_client.client import NewClient


def main() -> None:
    routes = {"/rpc/users/create": lambda data, req: ok(data)}
    with RpcTestServer(routes) as server:
        client = NewClient(server.base_url()).build()
        payload = UsersCreateInput(
            id="u-1",
            created_at=datetime(2026, 3, 1, tzinfo=timezone.utc),
            email="ana@example.com",
        )
        result = client.rpcs.users().procs.create().execute(payload)
        assert result.id == "u-1"
        assert result.email == "ana@example.com"
        assert result.created_at.year == 2026
        assert server.requests[0].json() == {
            "id": "u-1",
            "createdAt": "2026-03-01T00:00:00Z",
            "email": "ana@example.com",
        }


main()
