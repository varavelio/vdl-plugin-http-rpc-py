from pathlib import Path

from gen_types import User


def main() -> None:
    # Schemas without @httpRpc procedures emit no client module at all.
    assert not Path("rpc_client/client.py").exists()
    user = User.from_json('{"id": "u-1", "name": "Ana"}')
    assert user.to_dict() == {"id": "u-1", "name": "Ana"}


main()
