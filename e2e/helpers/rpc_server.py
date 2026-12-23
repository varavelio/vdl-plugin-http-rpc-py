"""
Shared VPP-2 test server for HTTP-RPC Python client e2e fixtures.

The server is a hand-written, spec-level HTTP server built only on the
Python standard library. Fixtures define routes returning VPP-2 envelopes
and then exercise the generated sync and async clients against it, so the
fixtures validate wire behavior independently of any generated server.
"""

from __future__ import annotations

import json
import threading
import time
from dataclasses import dataclass, field
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from typing import Any, Callable


def ok(output: Any = None) -> dict[str, Any]:
    """Builds a success envelope, omitting `output` when not given."""
    if output is None:
        return {"ok": True}
    return {"ok": True, "output": output}


def err(
    message: str,
    *,
    category: str | None = None,
    code: str | None = None,
    details: dict[str, Any] | None = None,
) -> dict[str, Any]:
    """Builds a failure envelope."""
    error: dict[str, Any] = {"message": message}
    if category is not None:
        error["category"] = category
    if code is not None:
        error["code"] = code
    if details is not None:
        error["details"] = details
    return {"ok": False, "error": error}


@dataclass
class RecordedRequest:
    """One HTTP request received by the test server."""

    method: str
    path: str
    headers: dict[str, str]
    body: bytes

    def json(self) -> Any:
        """Parses the request body as JSON, or returns {} when empty."""
        if not self.body:
            return {}
        return json.loads(self.body.decode("utf-8"))


# A route handler receives the parsed JSON body plus the recorded request
# and returns an envelope dict, a (status, body) tuple, or raw bytes/str.
RouteHandler = Callable[[Any, RecordedRequest], Any]


@dataclass
class RpcTestServer:
    """Threaded stdlib HTTP server speaking VPP-2 envelopes."""

    routes: dict[str, RouteHandler] = field(default_factory=dict)
    delay: float | Callable[[RecordedRequest], float] = 0.0
    failures_before_success: int = 0
    failure_status: int = 500
    raw_responder: Callable[[RecordedRequest], Any] | None = None

    requests: list[RecordedRequest] = field(default_factory=list)
    _http_server: ThreadingHTTPServer | None = None
    _thread: threading.Thread | None = None
    _lock: threading.Lock = field(default_factory=threading.Lock)
    _failures_seen: int = 0

    def __enter__(self) -> RpcTestServer:
        return self.start()

    def __exit__(self, *exc: Any) -> None:
        self.stop()

    def start(self) -> RpcTestServer:
        outer = self

        class Handler(BaseHTTPRequestHandler):
            def log_message(self, *args: Any) -> None:
                pass

            def do_POST(self) -> None:
                outer._handle(self)

            def do_GET(self) -> None:
                length = len(b"{}")
                self.send_response(405)
                self.send_header("Content-Type", "application/json")
                self.send_header("Content-Length", str(length))
                self.end_headers()
                self.wfile.write(b"{}")

        self._http_server = ThreadingHTTPServer(("127.0.0.1", 0), Handler)
        self._thread = threading.Thread(
            target=self._http_server.serve_forever, daemon=True
        )
        self._thread.start()
        return self

    def stop(self) -> None:
        if self._http_server is not None:
            self._http_server.shutdown()
            self._http_server.server_close()
            self._http_server = None

    def base_url(self, prefix: str = "/rpc") -> str:
        assert self._http_server is not None, "server not started"
        port = self._http_server.server_address[1]
        return f"http://127.0.0.1:{port}{prefix}"

    def count(self, path: str | None = None) -> int:
        if path is None:
            return len(self.requests)
        return sum(1 for request in self.requests if request.path == path)

    def header(self, name: str, path: str | None = None, index: int = -1) -> str | None:
        matches = [r for r in self.requests if path is None or r.path == path]
        if not matches:
            return None
        return matches[index].headers.get(name.lower())

    def _handle(self, handler: BaseHTTPRequestHandler) -> None:
        length = int(handler.headers.get("Content-Length") or 0)
        body = handler.rfile.read(length) if length > 0 else b""
        headers = {key.lower(): value for key, value in handler.headers.items()}
        recorded = RecordedRequest(
            method="POST", path=handler.path, headers=headers, body=body
        )
        with self._lock:
            self.requests.append(recorded)

        delay = self.delay(recorded) if callable(self.delay) else self.delay
        if delay and delay > 0:
            time.sleep(delay)

        with self._lock:
            should_fail = self._failures_seen < self.failures_before_success
            if should_fail:
                self._failures_seen += 1

        if should_fail:
            status, payload = self.failure_status, b"{}"
        else:
            result: Any = None
            if self.raw_responder is not None:
                result = self.raw_responder(recorded)
            if result is None:
                route = self.routes.get(handler.path)
                if route is None:
                    status, payload = (
                        200,
                        json.dumps(err("Not found", code="NOT_FOUND")).encode(),
                    )
                else:
                    try:
                        data = recorded.json()
                    except Exception:
                        data = {}
                    result = route(data, recorded)
                    status, payload = self._encode_result(result)
            else:
                status, payload = self._encode_result(result)

        handler.send_response(status)
        handler.send_header("Content-Type", "application/json")
        handler.send_header("Content-Length", str(len(payload)))
        handler.end_headers()
        if payload:
            try:
                handler.wfile.write(payload)
            except (BrokenPipeError, ConnectionResetError):
                pass

    @staticmethod
    def _encode_result(result: Any) -> tuple[int, bytes]:
        if isinstance(result, tuple):
            status, payload = result
            if isinstance(payload, dict):
                return int(status), json.dumps(payload).encode()
            if isinstance(payload, str):
                return int(status), payload.encode()
            return int(status), bytes(payload)
        if isinstance(result, dict):
            return 200, json.dumps(result).encode()
        if isinstance(result, str):
            return 200, result.encode()
        return 200, bytes(result)
