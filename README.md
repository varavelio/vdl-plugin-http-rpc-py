<p align="center">
  <img
    src="https://cdn.jsdelivr.net/gh/varavelio/vdl@9cb843/assets/png/vdl.png"
    alt="VDL logo"
    width="130"
  />
</p>

<h1 align="center">VDL HTTP RPC Python Plugin</h1>

<p align="center">
  Generate Python <strong>HTTP RPC clients</strong> (sync and async) from annotation-based VDL services.
</p>

<p align="center">
  <a href="https://varavel.com">
    <img
      src="https://cdn.jsdelivr.net/gh/varavelio/brand@1.0.0/dist/badges/project.svg"
      alt="A Varavel project"
    />
  </a>
  <a href="https://vdl.varavel.com">
    <img
      src="https://cdn.jsdelivr.net/gh/varavelio/brand@1.0.0/dist/badges/vdl-plugin.svg"
      alt="VDL Plugin"
    />
  </a>
</p>

<p align="center">
  Strictly follows <a href="https://vdl.varavel.com/docs/protocols/http-rpc/">VPP-2: HTTP-RPC</a>.
</p>

This plugin generates an HTTP RPC **client only**, with both a synchronous
and an asynchronous interface in a single package. Generated code has zero
third-party dependencies: it only uses the Python standard library and
requires Python 3.11 or newer.

Data models come from [`varavelio/vdl-plugin-py`](https://github.com/varavelio/vdl-plugin-py): generate types first, then point this plugin at them. The plugin reuses the exact model class names that plugin generates (for example `MessagesSendInput` / `MessagesSendOutput`).

## Quick Start

Generate Python models, then the HTTP RPC client:

```vdl
const config = {
  version 1
  plugins [
    {
      src "varavelio/vdl-plugin-py@<version>" // Use a version from plugin releases
      schema "./schema.vdl"
      outDir "./gen_types"
    }
    {
      src "varavelio/vdl-plugin-http-rpc-py@<version>" // Use a version from plugin releases
      schema "./schema.vdl"
      outDir "./rpc_client"
      options {
        typesImport "gen_types"
      }
    }
  ]
}
```

Run your normal VDL generation command (`vdl generate`). The RPC block writes a `client.py` module plus an `__init__.py` that re-exports its public API into its `outDir`, so the client is imported from the package itself (`from rpc_client import NewClient`). Schemas without `@httpRpc` procedures emit no file.

## Plugin Options

`typesImport` is required; `target` is optional.

| Option        | Type   | Default  | What it changes                                                                                                                                                                                                                                                                                                                                                 |
| ------------- | ------ | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `typesImport` | string | required | Python module path that exports the generated model types (for example `"gen_types"`, `"gen_types.types"`, or a relative `"..types"`). The value is used exactly as provided, so choose the form that matches your layout. Generate models and client into different `outDir`s because both plugins emit `__init__.py`, and VDL rejects duplicate output paths. |
| `target`      | string | `client` | Accepted for configuration familiarity with other plugins. Must be `"client"`; this plugin is client-only.                                                                                                                                                                                                                                                      |

## Usage

```python
from gen_types import CalculatorAddInput
from rpc_client import NewClient

client = NewClient("http://localhost:8080/rpc").build()

result = client.rpcs.calculator().procs.add().execute(CalculatorAddInput(a=10, b=32))
print(result.sum)
```

Inputs accept the generated model instance or a plain `dict` with wire keys. Procedures without `output` return `None`; procedures without `input` are called with no argument.

### Async client

```python
import asyncio

from rpc_client import NewAsyncClient


async def main() -> None:
    client = NewAsyncClient("http://localhost:8080/rpc").build()
    result = await client.rpcs.calculator().procs.add().execute({"a": 10, "b": 32})
    print(result.sum)


asyncio.run(main())
```

Cancelling the surrounding asyncio task cancels the call (`asyncio.CancelledError` propagates).

### HTTP adapters

Both clients work through a small adapter interface, so you can plug in any HTTP stack (`httpx`, `requests`, aiohttp, test doubles, ...) without changing call sites:

```python
from rpc_client import HttpRequest, HttpResponse


class SyncAdapter:
    def send(
        self, request: HttpRequest
    ) -> (
        HttpResponse
    ): ...  # perform the request, return HttpResponse(status, headers, body)


class AsyncAdapter:
    async def send(self, request: HttpRequest) -> HttpResponse: ...
```

Pass an adapter instance — or a plain callable taking an `HttpRequest` — with `with_adapter(...)` on the builder, or as the `adapter=` argument of `Client(...)` / `AsyncClient(...)`. Adapters receive the method, URL, headers, body, and effective timeout.

With no adapter configured:

- the sync client uses `StdlibSyncHttpAdapter`, built on `urllib.request`;
- the async client uses `StdlibAsyncHttpAdapter`, which runs that same sync adapter in a thread via `asyncio.to_thread` - still zero dependencies. For production async workloads, supply an adapter backed by your async HTTP library.

### Headers, interceptors, retries, timeouts

Configuration is layered: procedure builder overrides service defaults, which override client (builder) defaults.

```python
from rpc_client import NewClient, RetryConfig


def add_token(headers: dict[str, str]) -> None:
    headers["authorization"] = "Bearer ..."  # runs before every attempt


def logging_interceptor(info, nxt):
    print(info.rpc_name, info.proc_name, info.input_as(CalculatorAddInput))
    return nxt(info)


client = (
    NewClient("http://localhost:8080/rpc")
    .with_global_header("x-client", "demo")
    .with_header_provider(add_token)
    .with_interceptor(logging_interceptor)
    .with_retries(max_attempts=3, initial_delay=0.1, max_delay=1.0)
    .with_timeout(5.0)
    .with_max_response_body_bytes(1024 * 1024)
    .build()
)

# Service defaults, applied to every Calculator call:
client.rpcs.calculator().with_header("x-service", "calculator")

# Per-call overrides:
result = (
    client.rpcs.calculator()
    .procs.add()
    .with_header("x-call", "one-off")
    .with_retry_config(RetryConfig(max_attempts=5, initial_delay=0.05))
    .with_timeout(2.0)
    .execute(CalculatorAddInput(a=1, b=2))
)
```

Defaults: one attempt, 30 second timeout, 4 MiB response cap. Retries are on by default only for transport failures and HTTP 5xx; a custom `should_retry` decider receives a `RetryDecisionContext` and decides.

Validating deciders, header providers and interceptors may be plain or `async def` callables on the async client; on the sync client they must be synchronous.

### Errors

Application errors (`ok: false` envelopes, HTTP 200) raise `VdlError` with the server-provided fields:

```python
from rpc_client import InvalidOutputError, VdlError

try:
    client.rpcs.users().procs.get_user().execute(...)
except VdlError as error:
    error.message  # human-readable message
    error.category  # optional error class, e.g. "NotFound"
    error.code  # optional machine-readable code, e.g. "USER_NOT_FOUND"
    error.details  # optional structured context dict
```

Transport and decoding failures are also `VdlError` instances, distinguished by `code`: `BAD_STATUS` (non-200), `REQUEST_TIMEOUT`, `TRANSPORT_ERROR`, `BODY_TOO_LARGE`, `DECODE_RESPONSE`, `ENCODE_INPUT`. Invalid inputs raise `InvalidInputError` before anything is sent; malformed outputs raise `InvalidOutputError`.

### Catalogs

Both clients ship the VPP-2 catalogs as module constants:

- `VDL_PROCS`: every procedure with `rpc_name`, `rpc_route`, `name`, `path`, `has_input`, `has_output`, and its non-marker annotations.
- `VDL_PATHS`: nested `rpc_name -> proc_name -> path` mapping.

Annotations are copied per request, so interceptors cannot mutate catalog state across calls.

## Services Look Like This

Services are plain VDL types: `@httpRpc` marks the service, `@proc` marks each procedure. `input` and `output` are optional.

```vdl
@httpRpc
type Calculator {
  @proc
  add {
    input {
      a int
      b int
    }

    output {
      sum int
    }
  }
}
```

The client calls `POST <baseURL>/calculator/add` (VPP-2 `lowerFirst` route rule) with a JSON body — `{}` when the procedure has no input — and decodes the `{ok, output}` / `{ok: false, error}` envelope. See [SECURITY.md](SECURITY.md) for response-size, validation, and error-handling guarantees.

## License

This plugin is released under the MIT License. See [LICENSE](LICENSE).
