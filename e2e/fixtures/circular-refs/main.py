import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "helpers"))
from rpc_server import RpcTestServer, ok

from gen_types import TreeNode, TreesGrowInput
from rpc_client.client import NewClient


def main() -> None:
    routes = {
        "/rpc/trees/grow": lambda data, req: ok({"root": data["node"]}),
    }
    with RpcTestServer(routes) as server:
        client = NewClient(server.base_url()).build()
        tree = TreeNode(
            label="root",
            children=[
                TreeNode(label="left", children=[]),
                TreeNode(
                    label="right",
                    children=[TreeNode(label="leaf", children=[])],
                ),
            ],
        )
        result = client.rpcs.trees().procs.grow().execute(TreesGrowInput(node=tree))
        assert result.root == tree
        assert result.root.children[1].children[0].label == "leaf"


main()
