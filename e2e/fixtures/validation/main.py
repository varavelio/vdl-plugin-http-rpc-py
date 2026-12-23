import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "helpers"))
from rpc_server import RpcTestServer, ok

from rpc_client.client import InvalidInputError, InvalidOutputError, NewClient


def main() -> None:
    routes = {
        "/rpc/profiles/get": lambda data, req: ok({"id": "u-1", "age": 30}),
        "/rpc/profiles/missing": lambda data, req: ok({"id": "u-1"}),
        "/rpc/profiles/wrongType": lambda data, req: ok({"id": "u-1", "age": "old"}),
        "/rpc/profiles/update": lambda data, req: ok(data),
    }
    with RpcTestServer(routes) as server:
        client = NewClient(server.base_url()).build()

        assert client.rpcs.profiles().procs.get().execute().age == 30
        assert (
            client.rpcs.profiles().procs.update().execute({"name": "Ana"}).name == "Ana"
        )

        for call in (
            client.rpcs.profiles().procs.missing().execute,
            client.rpcs.profiles().procs.wrong_type().execute,
        ):
            try:
                call()
            except InvalidOutputError as error:
                assert error.code == "INVALID_OUTPUT"
            else:
                raise AssertionError("expected InvalidOutputError")

        try:
            client.rpcs.profiles().procs.update().execute(123)
        except InvalidInputError as error:
            assert error.code == "INVALID_INPUT"
        else:
            raise AssertionError("expected InvalidInputError")


main()
