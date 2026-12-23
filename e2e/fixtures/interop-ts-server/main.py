import asyncio
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "helpers"))

from gen_types import CalculatorAddInput, UsersGetUserInput
from rpc_client.client import NewAsyncClient, NewClient


def main() -> None:
    fixture_dir = Path(__file__).resolve().parent
    process = subprocess.Popen(
        ["node", "server.mjs"],
        cwd=fixture_dir,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        text=True,
    )
    try:
        ready = process.stdout.readline().strip()
        assert ready.startswith("PORT="), f"TS server did not start: {ready}"
        port = ready.split("=", 1)[1]
        base = f"http://127.0.0.1:{port}/rpc"

        sync_client = NewClient(base).build()
        result = (
            sync_client.rpcs.calculator()
            .procs.add()
            .execute(CalculatorAddInput(a=19, b=23))
        )
        assert result.sum == 42
        user = (
            sync_client.rpcs.users()
            .procs.get_user()
            .execute(UsersGetUserInput(user_id="u-7"))
        )
        assert user.email == "ana@example.com"

        async def run_async() -> None:
            async_client = NewAsyncClient(base).build()
            result = (
                await async_client.rpcs.calculator()
                .procs.add()
                .execute({"a": 1, "b": 2})
            )
            assert result.sum == 3

        asyncio.run(run_async())
    finally:
        process.terminate()
        try:
            process.wait(timeout=5)
        except subprocess.TimeoutExpired:
            process.kill()


main()
