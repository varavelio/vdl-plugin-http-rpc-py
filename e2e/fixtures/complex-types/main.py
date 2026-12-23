import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "helpers"))
from rpc_server import RpcTestServer, ok

from gen_types import Address, OrdersSubmitInputCustomer, OrdersSubmitInput
from rpc_client.client import NewClient


def main() -> None:
    def handler(data, req):
        return ok(
            {
                "customer": data["customer"],
                "total": 99,
                "items": [{"sku": "a-1", "qty": 2}],
            }
        )

    routes = {"/rpc/orders/submit": handler}
    with RpcTestServer(routes) as server:
        client = NewClient(server.base_url()).build()
        payload = OrdersSubmitInput(
            customer=OrdersSubmitInputCustomer(
                name="Ana",
                address=Address(street="Main 1", zip=12345),
            ),
            tags=["wholesale", "priority"],
            scores={"main": 10, "backup": 3},
            matrix=[[1, 2], [3]],
            note=None,
        )
        result = client.rpcs.orders().procs.submit().execute(payload)
        assert result.customer.name == "Ana"
        assert result.customer.address.zip == 12345
        assert result.total == 99
        assert result.items[0].sku == "a-1"
        assert result.items[0].qty == 2

        sent = server.requests[0].json()
        assert sent["customer"] == {
            "name": "Ana",
            "address": {"street": "Main 1", "zip": 12345},
        }
        assert sent["scores"] == {"main": 10, "backup": 3}
        assert sent["matrix"] == [[1, 2], [3]]


main()
