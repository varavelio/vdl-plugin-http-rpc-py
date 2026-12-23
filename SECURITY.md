# Security

This document describes how the generated Python client protects itself,
and where that protection ends.

The generated client is 100% standard-library Python. It makes no
third-party calls of its own; the HTTP transport you configure (the
default `urllib` adapter, or your own adapter) is the only network code.

## What the generated code handles

**Response size.** The client reads at most 4 MiB per response by
default, tunable with `with_max_response_body_bytes` (values <= 0
restore the default), so a hostile or misbehaving server cannot exhaust
client memory through the generated code.

**Malformed bodies.** A 200 response body must be exactly one JSON
value holding a VPP-2 envelope. Anything else, including trailing
garbage after a valid value, is rejected and never reaches your code as
output.

**Output validation.** Procedure outputs are decoded through the
generated model types from `varavelio/vdl-plugin-py` before they reach
your code. Malformed outputs raise `InvalidOutputError` instead of
leaking partially decoded values.

**Request isolation.** Procedure metadata and annotations are copied
for each request, so an interceptor that touches them cannot leak state
into other requests.

**Errors.** Application errors (`ok: false` envelopes) surface as
`VdlError` with the server-provided `message`, `category`, `code`, and
`details`. Transport failures (non-200 status, timeouts, connection
errors) are distinguished by code (`BAD_STATUS`, `REQUEST_TIMEOUT`,
`TRANSPORT_ERROR`, ...) and are never confused with application errors.

## What it does not handle

TLS, certificate validation policy, proxies, rate limiting, retries
against non-idempotent procedures, and trusting the URLs you configure
are your responsibility, as usual. Custom HTTP adapters receive the
full `HttpRequest` (including timeout and headers) and are responsible
for honoring it.

## Reporting

If you find a way to break any of the guarantees above through the
generated code alone, please report it with a reproduction: schema,
response bytes, and observed behavior.
