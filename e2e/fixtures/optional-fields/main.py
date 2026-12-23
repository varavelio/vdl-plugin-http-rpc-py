import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "helpers"))
from rpc_server import RpcTestServer, ok

from gen_types import ProfilesGetInput
from rpc_client.client import NewClient


def main() -> None:
    def handler(data, req):
        if data["userId"] == "bare":
            return ok({"id": "bare"})
        return ok({"id": data["userId"], "nickname": "ana", "tags": ["a"]})

    routes = {"/rpc/profiles/get": handler}
    with RpcTestServer(routes) as server:
        client = NewClient(server.base_url()).build()

        bare = (
            client.rpcs.profiles().procs.get().execute(ProfilesGetInput(user_id="bare"))
        )
        assert bare.id == "bare"
        assert bare.nickname is None
        assert bare.tags is None

        full = (
            client.rpcs.profiles()
            .procs.get()
            .execute(ProfilesGetInput(user_id="u-2", verbose=True))
        )
        assert full.nickname == "ana"
        assert full.tags == ["a"]


main()
