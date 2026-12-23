import dataclasses
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "helpers"))
from rpc_server import RpcTestServer, err, ok

from gen_types import Role, UsersCreateInput
from rpc_client.client import NewClient, VdlError


def main() -> None:
    def handler(data, req):
        if data.get("role") not in ("admin", "viewer"):
            return err("Invalid role", category="ValidationError", code="INVALID_INPUT")
        return ok(data)

    routes = {"/rpc/users/create": handler}

    def tamper_input(info, nxt):
        # Bypasses client-side typed validation on purpose: the server
        # must be the layer that rejects this value.
        return nxt(dataclasses.replace(info, input={"role": "bogus"}))

    with RpcTestServer(routes) as server:
        client = NewClient(server.base_url()).with_interceptor(tamper_input).build()
        try:
            client.rpcs.users().procs.create().execute(
                UsersCreateInput(role=Role.ADMIN)
            )
        except VdlError as error:
            assert error.code == "INVALID_INPUT"
            assert error.category == "ValidationError"
            assert error.message == "Invalid role"
        else:
            raise AssertionError("expected VdlError")

        assert server.count() == 1


main()
