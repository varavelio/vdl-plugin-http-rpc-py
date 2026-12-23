import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "helpers"))
from rpc_server import RpcTestServer, ok

from gen_types import MessagesSendInput, MessagesSendLegacyInput
from rpc_client.client import VDL_PROCS, NewClient


def main() -> None:
    by_name = {p.name: p for p in VDL_PROCS}
    send_annotations = {a.name: a.argument for a in by_name["send"].annotations}
    assert send_annotations["cache"] == "room"
    assert send_annotations["meta"] == {"tier": "gold", "priority": 1}

    legacy_annotations = {a.name: a.argument for a in by_name["sendLegacy"].annotations}
    assert legacy_annotations["deprecated"] == "Use send instead."

    seen: list[dict] = []

    def mutating_interceptor(info, nxt):
        # Mutating per-request annotation copies must never leak into the
        # shared catalog or into later requests.
        for annotation in info.annotations:
            if isinstance(annotation.argument, dict):
                annotation.argument["tier"] = "mutated"
        seen.append({a.name: a.argument for a in info.annotations})
        return nxt(info)

    routes = {
        "/rpc/messages/send": lambda data, req: ok({"accepted": True}),
        "/rpc/messages/sendLegacy": lambda data, req: ok({"accepted": True}),
    }
    with RpcTestServer(routes) as server:
        client = (
            NewClient(server.base_url()).with_interceptor(mutating_interceptor).build()
        )
        payload = MessagesSendInput(room_id="r-1", text="hello")
        assert client.rpcs.messages().procs.send().execute(payload).accepted is True
        assert client.rpcs.messages().procs.send().execute(payload).accepted is True
        assert (
            client.rpcs.messages()
            .procs.send_legacy()
            .execute(MessagesSendLegacyInput(text="hi"))
            .accepted
            is True
        )

    assert seen[0]["meta"] == {"tier": "mutated", "priority": 1}
    assert seen[1]["meta"] == {"tier": "mutated", "priority": 1}
    pristine = {a.name: a.argument for a in by_name["send"].annotations}
    assert pristine["meta"] == {"tier": "gold", "priority": 1}


main()
