import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "helpers"))
from rpc_server import RpcTestServer, err

from gen_types import UsersGetUserInput
from rpc_client.client import NewClient, VdlError


def main() -> None:
    routes = {
        "/rpc/users/getUser": lambda data, req: err(
            "User not found.",
            category="NotFound",
            code="USER_NOT_FOUND",
            details={"userId": data["userId"]},
        ),
    }
    with RpcTestServer(routes) as server:
        client = NewClient(server.base_url()).build()
        try:
            client.rpcs.users().procs.get_user().execute(
                UsersGetUserInput(user_id="u-9")
            )
        except VdlError as error:
            assert error.message == "User not found."
            assert error.category == "NotFound"
            assert error.code == "USER_NOT_FOUND"
            assert error.details == {"userId": "u-9"}
            assert error.to_dict() == {
                "message": "User not found.",
                "category": "NotFound",
                "code": "USER_NOT_FOUND",
                "details": {"userId": "u-9"},
            }
        else:
            raise AssertionError("expected VdlError")


main()
