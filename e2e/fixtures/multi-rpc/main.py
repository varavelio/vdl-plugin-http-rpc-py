import asyncio
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "helpers"))
from rpc_server import RpcTestServer, ok

from gen_types import OrdersCreateOrderInput, UsersGetUserInput
from rpc_client.client import NewAsyncClient, NewClient


def main() -> None:
    routes = {
        "/rpc/users/getUser": lambda data, req: ok(
            {"id": data["userId"], "email": "ana@example.com"}
        ),
        "/rpc/orders/createOrder": lambda data, req: ok(
            {"orderId": "order-1", "total": data["quantity"] * 7}
        ),
    }
    with RpcTestServer(routes) as server:
        base = server.base_url()
        client = NewClient(base).build()

        user = (
            client.rpcs.users()
            .procs.get_user()
            .execute(UsersGetUserInput(user_id="u-1"))
        )

        assert user.id == "u-1"
        assert user.email == "ana@example.com"

        order = (
            client.rpcs.orders()
            .procs.create_order()
            .execute(OrdersCreateOrderInput(item_id="item-9", quantity=3))
        )
        assert order.order_id == "order-1"
        assert order.total == 21

        async def run_async() -> None:
            async_client = NewAsyncClient(base).build()
            user = (
                await async_client.rpcs.users()
                .procs.get_user()
                .execute({"userId": "u-2"})
            )
            assert user.email == "ana@example.com"

        asyncio.run(run_async())
        assert server.count("/rpc/users/getUser") == 2
        assert server.count("/rpc/orders/createOrder") == 1


main()
