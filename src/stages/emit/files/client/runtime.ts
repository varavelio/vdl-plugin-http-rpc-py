import { dedent } from "@varavel/vdl-plugin-sdk/utils/strings";

/**
 * Returns the shared Python core types source (errors, catalog types,
 * adapter protocols, stdlib adapters and helpers) embedded into the
 * generated client module.
 */
export function renderCoreSource(): string {
  return CORE_SOURCE.trim();
}

/**
 * Returns the synchronous client runtime source embedded into the
 * generated client module.
 */
export function renderSyncRuntimeSource(): string {
  return SYNC_RUNTIME_SOURCE.trim();
}

/**
 * Returns the asynchronous client runtime source embedded into the
 * generated client module.
 */
export function renderAsyncRuntimeSource(): string {
  return ASYNC_RUNTIME_SOURCE.trim();
}

const CORE_SOURCE = dedent(/* python */ `
  # ---------------------------------------------------------------------------
  # Core types
  # ---------------------------------------------------------------------------

  _T = TypeVar("_T")

  DEFAULT_MAX_RESPONSE_BODY_BYTES = 4 * 1024 * 1024


  @dataclass(frozen=True)
  class Annotation:
      """Procedure annotation metadata preserved from the VDL schema."""

      name: str
      argument: Any = None


  @dataclass(frozen=True)
  class ProcDefinition:
      """Runtime description of a generated procedure."""

      rpc_name: str
      rpc_route: str
      name: str
      path: str
      has_input: bool
      has_output: bool
      annotations: tuple[Annotation, ...] = ()


  def _clone_proc(proc: ProcDefinition) -> ProcDefinition:
      """Returns an isolated copy of a procedure definition for one request."""
      return copy.deepcopy(proc)


  class VdlError(Exception):
      """Structured error returned by VDL HTTP-RPC calls.

      Application errors ('ok: false' envelopes) and client transport or
      decoding failures are both surfaced as 'VdlError'; 'code' and
      'category' distinguish them.
      """

      def __init__(
          self,
          message: str,
          *,
          category: str | None = None,
          code: str | None = None,
          details: dict[str, Any] | None = None,
      ) -> None:
          super().__init__(message)
          self.message = message
          self.category = category
          self.code = code
          self.details = details

      def to_dict(self) -> dict[str, Any]:
          """Serializes the error, omitting absent optional fields."""
          result: dict[str, Any] = {"message": self.message}
          if self.category is not None:
              result["category"] = self.category
          if self.code is not None:
              result["code"] = self.code
          if self.details is not None:
              result["details"] = self.details
          return result

      def __repr__(self) -> str:
          return (
              f"VdlError(message={self.message!r}, category={self.category!r}, "
              f"code={self.code!r}, details={self.details!r})"
          )


  class InvalidInputError(VdlError):
      """Raised when a procedure input fails client-side validation."""

      def __init__(self, message: str, *, details: dict[str, Any] | None = None) -> None:
          super().__init__(
              message, category="ValidationError", code="INVALID_INPUT", details=details
          )


  class InvalidOutputError(VdlError):
      """Raised when a procedure output fails client-side validation."""

      def __init__(self, message: str, *, details: dict[str, Any] | None = None) -> None:
          super().__init__(
              message, category="ValidationError", code="INVALID_OUTPUT", details=details
          )


  def as_error(error: BaseException) -> VdlError:
      """Normalizes an arbitrary exception into a 'VdlError'."""
      if isinstance(error, VdlError):
          return error
      return VdlError(str(error) or repr(error))


  def input_as(value: Any, expected_type: type[_T]) -> _T | None:
      """Returns 'value' as 'expected_type', or 'None' when it does not match."""
      return value if isinstance(value, expected_type) else None


  @dataclass(frozen=True)
  class RetryDecisionContext:
      """Context handed to a retry decider after a failed attempt."""

      attempt: int
      max_attempts: int
      error: VdlError
      input: Any
      proc: ProcDefinition | None
      default_retryable: bool


  @dataclass(frozen=True)
  class RetryConfig:
      """Retry policy for procedure calls. One attempt by default."""

      max_attempts: int = 1
      initial_delay: float = 0.0
      max_delay: float = 0.0
      delay_multiplier: float = 1.0
      jitter: float = 0.2
      should_retry: Any = None

      def __post_init__(self) -> None:
          object.__setattr__(self, "max_attempts", max(1, int(self.max_attempts)))
          object.__setattr__(self, "initial_delay", max(0.0, float(self.initial_delay)))
          object.__setattr__(self, "max_delay", max(0.0, float(self.max_delay)))
          object.__setattr__(self, "delay_multiplier", max(1.0, float(self.delay_multiplier)))
          object.__setattr__(self, "jitter", min(1.0, max(0.0, float(self.jitter))))


  @dataclass(frozen=True)
  class TimeoutConfig:
      """Timeout policy for procedure calls, in seconds (30 by default)."""

      timeout: float = 30.0

      def __post_init__(self) -> None:
          object.__setattr__(self, "timeout", max(0.0, float(self.timeout)))


  _DEFAULT_RETRY_CONFIG = RetryConfig()
  _DEFAULT_TIMEOUT_CONFIG = TimeoutConfig()


  @dataclass(frozen=True)
  class RequestInfo:
      """Information about the procedure call currently being executed."""

      rpc_name: str
      proc_name: str
      input: Any
      annotations: tuple[Annotation, ...] = ()
      proc: ProcDefinition | None = None
      headers: dict[str, str] = field(default_factory=dict)

      def input_as(self, expected_type: type[_T]) -> _T | None:
          """Returns the request input as 'expected_type', when it matches."""
          return input_as(self.input, expected_type)


  @dataclass
  class HttpRequest:
      """One outgoing HTTP request handed to an HTTP adapter."""

      method: str
      url: str
      headers: dict[str, str]
      body: bytes
      timeout: float | None = None


  @dataclass
  class HttpResponse:
      """One incoming HTTP response returned by an HTTP adapter."""

      status: int
      headers: Mapping[str, str]
      body: bytes

      def __post_init__(self) -> None:
          if isinstance(self.body, str):
              self.body = self.body.encode("utf-8")
          elif isinstance(self.body, (bytearray, memoryview)):
              self.body = bytes(self.body)


  class SyncHttpAdapter(Protocol):
      """Synchronous HTTP transport. Supply an instance to the sync client."""

      def send(self, request: HttpRequest) -> HttpResponse:
          """Sends one request and returns the raw HTTP response."""
          ...


  class AsyncHttpAdapter(Protocol):
      """Asynchronous HTTP transport. Supply an instance to the async client."""

      async def send(self, request: HttpRequest) -> HttpResponse:
          """Sends one request and returns the raw HTTP response."""
          ...


  # Header providers receive the mutable headers dict before every attempt.
  # They may mutate it in place or return a mapping to merge into it.
  SyncHeaderProvider = Callable[[dict[str, str]], Any]
  AsyncHeaderProvider = Callable[[dict[str, str]], Any]

  # Invokers return the decoded success envelope dict, or raise 'VdlError'.
  SyncInvoker = Callable[[RequestInfo], dict[str, Any]]
  AsyncInvoker = Callable[[RequestInfo], Awaitable[dict[str, Any]]]

  # Interceptors wrap the invoker chain around one procedure call.
  SyncInterceptor = Callable[[RequestInfo, SyncInvoker], dict[str, Any]]
  AsyncInterceptor = Callable[[RequestInfo, AsyncInvoker], Any]

  SyncRetryDecider = Callable[[RetryDecisionContext], bool]
  AsyncRetryDecider = Callable[[RetryDecisionContext], Any]


  def _find_proc(rpc_name: str, proc_name: str) -> ProcDefinition | None:
      for proc in globals().get("VDL_PROCS", ()):
          if proc.rpc_name == rpc_name and proc.name == proc_name:
              return proc
      return None


  def _calculate_backoff(config: RetryConfig, attempt: int) -> float:
      delay = config.initial_delay
      for _ in range(attempt - 1):
          delay *= config.delay_multiplier
      if config.max_delay > 0:
          delay = min(delay, config.max_delay)
      if delay <= 0 or config.jitter <= 0:
          return delay
      low = max(0.0, delay * (1.0 - config.jitter))
      high = delay * (1.0 + config.jitter)
      return random.uniform(low, high)


  def _json_default(value: Any) -> Any:
      if isinstance(value, Enum):
          return value.value
      if isinstance(value, datetime):
          text = value.isoformat()
          return text[:-6] + "Z" if text.endswith("+00:00") else text
      if is_dataclass(value) and not isinstance(value, type):
          if hasattr(value, "to_dict"):
              return value.to_dict()
          return dataclasses.asdict(value)
      raise TypeError(f"Object of type {type(value).__name__} is not JSON serializable")


  def _encode_input(value: Any, rpc_name: str, proc_name: str) -> bytes:
      if value is None:
          return b"{}"
      try:
          if isinstance(value, Mapping):
              payload: Any = dict(value)
          elif hasattr(value, "to_dict"):
              payload = value.to_dict()
          else:
              payload = value
          return json.dumps(payload, default=_json_default).encode("utf-8")
      except VdlError:
          raise
      except Exception as error:
          raise VdlError(
              f"Failed to encode input for {rpc_name}.{proc_name}: {error}",
              category="ClientError",
              code="ENCODE_INPUT",
          ) from error


  def _validate_typed_input(value: Any, expected_type: type[_T]) -> _T:
      """Validates a call input against its generated model type.

      Accepts an instance of the model type or a plain mapping with wire
      keys (the Python analogue of the plain object inputs used by the
      TypeScript and Go clients).
      """
      try:
          if isinstance(value, expected_type):
              data = value.to_dict() if hasattr(value, "to_dict") else dict(value.__dict__)
          elif isinstance(value, Mapping):
              data = dict(value)
          else:
              raise InvalidInputError(
                  f"Expected {expected_type.__name__} or a mapping, got {type(value).__name__}"
              )
          return expected_type.from_dict(data)
      except InvalidInputError:
          raise
      except Exception as error:
          raise InvalidInputError(str(error)) from error


  def _decode_output(
      envelope: Mapping[str, Any], output_type: type[_T], rpc_name: str, proc_name: str
  ) -> _T:
      if "output" not in envelope:
          raise InvalidOutputError(
              f"Missing output for {rpc_name}.{proc_name}",
              details={"rpc": rpc_name, "proc": proc_name},
          )
      try:
          return output_type.from_dict(envelope["output"])
      except Exception as error:
          raise InvalidOutputError(
              f"Invalid output for {rpc_name}.{proc_name}: {error}",
              details={"rpc": rpc_name, "proc": proc_name},
          ) from error


  def _parse_envelope(body: bytes, max_bytes: int) -> dict[str, Any]:
      if len(body) > max_bytes:
          raise VdlError(
              "Response body too large", category="HTTPError", code="BODY_TOO_LARGE"
          )
      try:
          parsed = json.loads(body.decode("utf-8"))
      except Exception as error:
          raise VdlError(
              f"Failed to decode response: {error}",
              category="ClientError",
              code="DECODE_RESPONSE",
          ) from error
      if not isinstance(parsed, Mapping) or type(parsed.get("ok")) is not bool:
          raise VdlError(
              "Failed to decode response: expected an envelope object with a boolean ok field",
              category="ClientError",
              code="DECODE_RESPONSE",
          )
      return dict(parsed)


  def _error_from_envelope(envelope: Mapping[str, Any]) -> VdlError:
      error = envelope.get("error")
      if not isinstance(error, Mapping):
          raise VdlError(
              "Failed to decode response: error envelope without an error object",
              category="ClientError",
              code="DECODE_RESPONSE",
          )
      message = error.get("message")
      if not isinstance(message, str) or not message:
          message = "Unknown error"
      category = error.get("category")
      code = error.get("code")
      details = error.get("details")
      if details is not None and not isinstance(details, Mapping):
          raise VdlError(
              "Failed to decode response: error details must be an object",
              category="ClientError",
              code="DECODE_RESPONSE",
          )
      return VdlError(
          message,
          category=category if isinstance(category, str) else None,
          code=code if isinstance(code, str) else None,
          details=dict(details) if isinstance(details, Mapping) else None,
      )


  def _validate_returned_envelope(envelope: Any) -> dict[str, Any]:
      if not isinstance(envelope, Mapping) or type(envelope.get("ok")) is not bool:
          raise VdlError(
              "Interceptor returned an invalid envelope",
              category="ClientError",
              code="DECODE_RESPONSE",
          )
      if envelope.get("ok") is True:
          return dict(envelope)
      raise _error_from_envelope(envelope)


  def _adapter_send(adapter: Any, request: HttpRequest) -> Any:
      send = getattr(adapter, "send", None)
      if callable(send):
          return send(request)
      if callable(adapter):
          return adapter(request)
      raise TypeError("HTTP adapter must define send(request) or be callable")


  class StdlibSyncHttpAdapter:
      """Default synchronous adapter based on 'urllib' from the standard library."""

      def send(self, request: HttpRequest) -> HttpResponse:
          http_request = urllib.request.Request(
              request.url,
              data=request.body,
              method=request.method,
              headers=dict(request.headers),
          )
          try:
              with urllib.request.urlopen(http_request, timeout=request.timeout) as response:
                  return HttpResponse(
                      status=int(response.status),
                      headers=dict(response.headers.items()),
                      body=response.read(),
                  )
          except urllib.error.HTTPError as error:
              try:
                  body = error.read()
              except Exception:
                  body = b""
              headers = dict(error.headers.items()) if error.headers else {}
              return HttpResponse(status=int(error.code), headers=headers, body=body)


  UrllibSyncHttpAdapter = StdlibSyncHttpAdapter


  class StdlibAsyncHttpAdapter:
      """Default asynchronous adapter: runs the stdlib sync adapter in a thread."""

      def __init__(self, sync_adapter: Any = None) -> None:
          self._sync_adapter = sync_adapter if sync_adapter is not None else StdlibSyncHttpAdapter()

      async def send(self, request: HttpRequest) -> HttpResponse:
          return await asyncio.to_thread(_adapter_send_sync_checked, self._sync_adapter, request)


  UrllibAsyncHttpAdapter = StdlibAsyncHttpAdapter


  def _adapter_send_sync_checked(adapter: Any, request: HttpRequest) -> HttpResponse:
      result = _adapter_send(adapter, request)
      if inspect.isawaitable(result):
          if hasattr(result, "close"):
              result.close()
          raise TypeError(
              "Async HTTP adapter used with the synchronous client. "
              "Use AsyncClient or provide a synchronous adapter."
          )
      return result


  def _apply_header_provider_result(result: Any, headers: dict[str, str]) -> None:
      if isinstance(result, Mapping):
          headers.update(result)


  def _effective_retry(
      global_config: RetryConfig | None,
      rpc_configs: dict[str, RetryConfig],
      rpc_name: str,
      override: RetryConfig | None,
  ) -> RetryConfig:
      if override is not None:
          return override
      if rpc_name in rpc_configs:
          return rpc_configs[rpc_name]
      if global_config is not None:
          return global_config
      return _DEFAULT_RETRY_CONFIG


  def _effective_timeout(
      global_config: TimeoutConfig | None,
      rpc_configs: dict[str, TimeoutConfig],
      rpc_name: str,
      override: TimeoutConfig | None,
  ) -> TimeoutConfig:
      if override is not None:
          return override
      if rpc_name in rpc_configs:
          return rpc_configs[rpc_name]
      if global_config is not None:
          return global_config
      return _DEFAULT_TIMEOUT_CONFIG
`);

const SYNC_RUNTIME_SOURCE = dedent(/* python */ `
  # ---------------------------------------------------------------------------
  # Synchronous client runtime
  # ---------------------------------------------------------------------------


  class _SyncCore:
      """Core engine behind the generated synchronous client."""

      def __init__(
          self,
          base_url: str,
          *,
          adapter: Any = None,
          header_providers: Any = None,
          interceptors: Any = None,
          retry_config: RetryConfig | None = None,
          timeout_config: TimeoutConfig | None = None,
          max_response_body_bytes: int = DEFAULT_MAX_RESPONSE_BODY_BYTES,
      ) -> None:
          self.base_url = base_url.rstrip("/")
          self.adapter = adapter if adapter is not None else StdlibSyncHttpAdapter()
          self.header_providers: list[Any] = list(header_providers or [])
          self.interceptors: list[Any] = list(interceptors or [])
          self.retry_config = retry_config
          self.timeout_config = timeout_config
          self.max_response_body_bytes = (
              int(max_response_body_bytes)
              if max_response_body_bytes and int(max_response_body_bytes) > 0
              else DEFAULT_MAX_RESPONSE_BODY_BYTES
          )
          self.rpc_header_providers: dict[str, list[Any]] = {}
          self.rpc_interceptors: dict[str, list[Any]] = {}
          self.rpc_retry_configs: dict[str, RetryConfig] = {}
          self.rpc_timeout_configs: dict[str, TimeoutConfig] = {}

      def set_rpc_header_provider(self, rpc_name: str, provider: Any) -> None:
          self.rpc_header_providers.setdefault(rpc_name, []).append(provider)

      def add_rpc_interceptor(self, rpc_name: str, interceptor: Any) -> None:
          self.rpc_interceptors.setdefault(rpc_name, []).append(interceptor)

      def set_rpc_retry_config(self, rpc_name: str, config: RetryConfig) -> None:
          self.rpc_retry_configs[rpc_name] = config

      def set_rpc_timeout_config(self, rpc_name: str, config: TimeoutConfig) -> None:
          self.rpc_timeout_configs[rpc_name] = config

      def _apply_headers(
          self, rpc_name: str, headers: dict[str, str], proc_providers: Any
      ) -> None:
          providers: list[Any] = []
          providers.extend(self.header_providers)
          providers.extend(self.rpc_header_providers.get(rpc_name, []))
          providers.extend(proc_providers or [])
          for provider in providers:
              result = provider(headers)
              if inspect.isawaitable(result):
                  if hasattr(result, "close"):
                      result.close()
                  raise TypeError(
                      "Async header provider used with the synchronous client. "
                      "Use AsyncClient or provide a synchronous provider."
                  )
              _apply_header_provider_result(result, headers)

      @staticmethod
      def _should_retry(config: RetryConfig, context: RetryDecisionContext) -> bool:
          if config.should_retry is None:
              return context.default_retryable
          result = config.should_retry(context)
          if inspect.isawaitable(result):
              if hasattr(result, "close"):
                  result.close()
              raise TypeError("Async retry decider used with the synchronous client.")
          return bool(result)

      def call_proc(
          self,
          rpc_name: str,
          proc_name: str,
          input_value: Any,
          *,
          proc_header_providers: Any = (),
          retry_config: RetryConfig | None = None,
          timeout_config: TimeoutConfig | None = None,
      ) -> dict[str, Any]:
          found = _find_proc(rpc_name, proc_name)
          if found is None:
              raise VdlError(
                  f"{rpc_name}.{proc_name} proc not found in schema",
                  category="ClientError",
                  code="INVALID_PROC",
                  details={"rpc": rpc_name, "proc": proc_name},
              )
          proc = _clone_proc(found)
          request_info = RequestInfo(
              rpc_name=rpc_name,
              proc_name=proc_name,
              input=input_value,
              annotations=proc.annotations,
              proc=proc,
          )
          handler: Any = lambda req: self._invoke(
              req,
              proc,
              proc_header_providers,
              retry_config,
              timeout_config,
          )
          interceptors: list[Any] = []
          interceptors.extend(self.interceptors)
          interceptors.extend(self.rpc_interceptors.get(rpc_name, []))
          for interceptor in reversed(interceptors):
              handler = _wrap_sync_interceptor(interceptor, handler)
          return _validate_returned_envelope(handler(request_info))

      def _invoke(
          self,
          req: RequestInfo,
          proc: ProcDefinition,
          proc_header_providers: Any,
          proc_retry_config: RetryConfig | None,
          proc_timeout_config: TimeoutConfig | None,
      ) -> dict[str, Any]:
          retry_config = _effective_retry(
              self.retry_config, self.rpc_retry_configs, req.rpc_name, proc_retry_config
          )
          timeout_config = _effective_timeout(
              self.timeout_config, self.rpc_timeout_configs, req.rpc_name, proc_timeout_config
          )
          payload = _encode_input(req.input, req.rpc_name, req.proc_name)
          last_error: VdlError | None = None

          for attempt in range(1, retry_config.max_attempts + 1):
              headers: dict[str, str] = {
                  "content-type": "application/json",
                  "accept": "application/json",
              }
              headers.update(req.headers or {})
              try:
                  self._apply_headers(req.rpc_name, headers, proc_header_providers)
              except VdlError:
                  raise
              except Exception as error:
                  raise as_error(error) from error

              request = HttpRequest(
                  method="POST",
                  url=self.base_url + proc.path,
                  headers=headers,
                  body=payload,
                  timeout=timeout_config.timeout if timeout_config.timeout > 0 else None,
              )

              error: VdlError | None = None
              default_retryable = True
              response: Any = None
              try:
                  response = _adapter_send_sync_checked(self.adapter, request)
              except TimeoutError:
                  error = VdlError(
                      "Request timeout",
                      category="TimeoutError",
                      code="REQUEST_TIMEOUT",
                      details={"attempt": attempt},
                  )
              except VdlError:
                  raise
              except Exception as send_error:
                  error = VdlError(
                      str(send_error) or send_error.__class__.__name__,
                      category="TransportError",
                      code="TRANSPORT_ERROR",
                  )

              if error is None:
                  if response is None:
                      error = VdlError(
                          "Empty response from transport",
                          category="HTTPError",
                          code="BAD_RESPONSE",
                      )
                  elif int(response.status) != 200:
                      error = VdlError(
                          f"Unexpected HTTP status: {int(response.status)}",
                          category="HTTPError",
                          code="BAD_STATUS",
                          details={"status": int(response.status)},
                      )
                      default_retryable = int(response.status) >= 500
                  else:
                      try:
                          envelope = _parse_envelope(
                              bytes(response.body), self.max_response_body_bytes
                          )
                      except VdlError as decode_error:
                          error = decode_error
                          default_retryable = False
                      else:
                          if envelope.get("ok") is True:
                              return envelope
                          try:
                              error = _error_from_envelope(envelope)
                          except VdlError as decode_error:
                              error = decode_error
                          default_retryable = False

              if attempt < retry_config.max_attempts and self._should_retry(
                  retry_config,
                  RetryDecisionContext(
                      attempt=attempt,
                      max_attempts=retry_config.max_attempts,
                      error=error,
                      input=req.input,
                      proc=_clone_proc(proc),
                      default_retryable=default_retryable,
                  ),
              ):
                  last_error = error
                  delay = _calculate_backoff(retry_config, attempt)
                  if delay > 0:
                      time.sleep(delay)
                  continue
              raise error

          raise last_error or VdlError(
              "Unknown error", category="ClientError", code="UNKNOWN"
          )


  def _wrap_sync_interceptor(interceptor: Any, nxt: Any) -> Any:
      def call(req: RequestInfo) -> Any:
          return interceptor(req, nxt)

      return call


  class _SyncProcBuilderBase:
      """Base class for generated synchronous procedure builders."""

      def __init__(self, core: _SyncCore, rpc_name: str, proc_name: str) -> None:
          self._core = core
          self._rpc_name = rpc_name
          self._proc_name = proc_name
          self._header_providers: list[Any] = []
          self._retry_config: RetryConfig | None = None
          self._timeout_config: TimeoutConfig | None = None

      def with_header(self, key: str, value: str) -> Self:
          """Adds a static header to this procedure call."""
          self._header_providers.append(
              lambda headers, k=key, v=value: headers.__setitem__(k, v)
          )
          return self

      def with_header_provider(self, provider: SyncHeaderProvider) -> Self:
          """Adds a dynamic header provider to this procedure call."""
          self._header_providers.append(provider)
          return self

      def with_retry_config(self, config: RetryConfig) -> Self:
          """Sets the retry policy for this procedure call."""
          self._retry_config = config
          return self

      def with_retries(
          self,
          max_attempts: int = 3,
          *,
          initial_delay: float = 0.0,
          max_delay: float = 0.0,
          delay_multiplier: float = 1.0,
          jitter: float = 0.2,
          should_retry: Any = None,
      ) -> Self:
          """Configures retry behavior for this procedure call."""
          self._retry_config = RetryConfig(
              max_attempts=max_attempts,
              initial_delay=initial_delay,
              max_delay=max_delay,
              delay_multiplier=delay_multiplier,
              jitter=jitter,
              should_retry=should_retry,
          )
          return self

      def with_timeout_config(self, config: TimeoutConfig) -> Self:
          """Sets the timeout policy for this procedure call."""
          self._timeout_config = config
          return self

      def with_timeout(self, timeout: Any) -> Self:
          """Sets the timeout for this procedure call, in seconds."""
          self._timeout_config = (
              timeout if isinstance(timeout, TimeoutConfig) else TimeoutConfig(float(timeout))
          )
          return self

      def _call(self, input_value: Any) -> dict[str, Any]:
          return self._core.call_proc(
              self._rpc_name,
              self._proc_name,
              input_value,
              proc_header_providers=self._header_providers,
              retry_config=self._retry_config,
              timeout_config=self._timeout_config,
          )


  class _SyncServiceBase:
      """Base class for generated synchronous service accessors."""

      def __init__(self, core: _SyncCore, rpc_name: str) -> None:
          self._core = core
          self._rpc_name = rpc_name

      def with_header(self, key: str, value: str) -> Self:
          """Adds a static default header for every request to this service."""
          self._core.set_rpc_header_provider(
              self._rpc_name, lambda headers, k=key, v=value: headers.__setitem__(k, v)
          )
          return self

      def with_header_provider(self, provider: SyncHeaderProvider) -> Self:
          """Adds a dynamic default header provider for this service."""
          self._core.set_rpc_header_provider(self._rpc_name, provider)
          return self

      def with_interceptor(self, interceptor: SyncInterceptor) -> Self:
          """Adds an interceptor for every request to this service."""
          self._core.add_rpc_interceptor(self._rpc_name, interceptor)
          return self

      def with_retry_config(self, config: RetryConfig) -> Self:
          """Sets the retry policy for procedures in this service."""
          self._core.set_rpc_retry_config(self._rpc_name, config)
          return self

      def with_retries(
          self,
          max_attempts: int = 3,
          *,
          initial_delay: float = 0.0,
          max_delay: float = 0.0,
          delay_multiplier: float = 1.0,
          jitter: float = 0.2,
          should_retry: Any = None,
      ) -> Self:
          """Configures the retry policy for this service."""
          self._core.set_rpc_retry_config(
              self._rpc_name,
              RetryConfig(
                  max_attempts=max_attempts,
                  initial_delay=initial_delay,
                  max_delay=max_delay,
                  delay_multiplier=delay_multiplier,
                  jitter=jitter,
                  should_retry=should_retry,
              ),
          )
          return self

      def with_timeout_config(self, config: TimeoutConfig) -> Self:
          """Sets the timeout policy for procedures in this service."""
          self._core.set_rpc_timeout_config(self._rpc_name, config)
          return self

      def with_timeout(self, timeout: Any) -> Self:
          """Sets the timeout for this service, in seconds."""
          config = (
              timeout if isinstance(timeout, TimeoutConfig) else TimeoutConfig(float(timeout))
          )
          self._core.set_rpc_timeout_config(self._rpc_name, config)
          return self
`);

const ASYNC_RUNTIME_SOURCE = dedent(/* python */ `
  # ---------------------------------------------------------------------------
  # Asynchronous client runtime
  # ---------------------------------------------------------------------------


  class _AsyncCore:
      """Core engine behind the generated asynchronous client."""

      def __init__(
          self,
          base_url: str,
          *,
          adapter: Any = None,
          header_providers: Any = None,
          interceptors: Any = None,
          retry_config: RetryConfig | None = None,
          timeout_config: TimeoutConfig | None = None,
          max_response_body_bytes: int = DEFAULT_MAX_RESPONSE_BODY_BYTES,
      ) -> None:
          self.base_url = base_url.rstrip("/")
          self.adapter = adapter if adapter is not None else StdlibAsyncHttpAdapter()
          self.header_providers: list[Any] = list(header_providers or [])
          self.interceptors: list[Any] = list(interceptors or [])
          self.retry_config = retry_config
          self.timeout_config = timeout_config
          self.max_response_body_bytes = (
              int(max_response_body_bytes)
              if max_response_body_bytes and int(max_response_body_bytes) > 0
              else DEFAULT_MAX_RESPONSE_BODY_BYTES
          )
          self.rpc_header_providers: dict[str, list[Any]] = {}
          self.rpc_interceptors: dict[str, list[Any]] = {}
          self.rpc_retry_configs: dict[str, RetryConfig] = {}
          self.rpc_timeout_configs: dict[str, TimeoutConfig] = {}

      def set_rpc_header_provider(self, rpc_name: str, provider: Any) -> None:
          self.rpc_header_providers.setdefault(rpc_name, []).append(provider)

      def add_rpc_interceptor(self, rpc_name: str, interceptor: Any) -> None:
          self.rpc_interceptors.setdefault(rpc_name, []).append(interceptor)

      def set_rpc_retry_config(self, rpc_name: str, config: RetryConfig) -> None:
          self.rpc_retry_configs[rpc_name] = config

      def set_rpc_timeout_config(self, rpc_name: str, config: TimeoutConfig) -> None:
          self.rpc_timeout_configs[rpc_name] = config

      async def _apply_headers(
          self, rpc_name: str, headers: dict[str, str], proc_providers: Any
      ) -> None:
          providers: list[Any] = []
          providers.extend(self.header_providers)
          providers.extend(self.rpc_header_providers.get(rpc_name, []))
          providers.extend(proc_providers or [])
          for provider in providers:
              result = provider(headers)
              if inspect.isawaitable(result):
                  result = await result
              _apply_header_provider_result(result, headers)

      @staticmethod
      async def _should_retry(config: RetryConfig, context: RetryDecisionContext) -> bool:
          if config.should_retry is None:
              return context.default_retryable
          result = config.should_retry(context)
          if inspect.isawaitable(result):
              result = await result
          return bool(result)

      async def call_proc(
          self,
          rpc_name: str,
          proc_name: str,
          input_value: Any,
          *,
          proc_header_providers: Any = (),
          retry_config: RetryConfig | None = None,
          timeout_config: TimeoutConfig | None = None,
      ) -> dict[str, Any]:
          found = _find_proc(rpc_name, proc_name)
          if found is None:
              raise VdlError(
                  f"{rpc_name}.{proc_name} proc not found in schema",
                  category="ClientError",
                  code="INVALID_PROC",
                  details={"rpc": rpc_name, "proc": proc_name},
              )
          proc = _clone_proc(found)
          request_info = RequestInfo(
              rpc_name=rpc_name,
              proc_name=proc_name,
              input=input_value,
              annotations=proc.annotations,
              proc=proc,
          )

          async def invoke(req: RequestInfo) -> dict[str, Any]:
              return await self._invoke(
                  req,
                  proc,
                  proc_header_providers,
                  retry_config,
                  timeout_config,
              )

          handler: Any = invoke
          interceptors: list[Any] = []
          interceptors.extend(self.interceptors)
          interceptors.extend(self.rpc_interceptors.get(rpc_name, []))
          for interceptor in reversed(interceptors):
              handler = _wrap_async_interceptor(interceptor, handler)
          envelope = handler(request_info)
          if inspect.isawaitable(envelope):
              envelope = await envelope
          return _validate_returned_envelope(envelope)

      async def _invoke(
          self,
          req: RequestInfo,
          proc: ProcDefinition,
          proc_header_providers: Any,
          proc_retry_config: RetryConfig | None,
          proc_timeout_config: TimeoutConfig | None,
      ) -> dict[str, Any]:
          retry_config = _effective_retry(
              self.retry_config, self.rpc_retry_configs, req.rpc_name, proc_retry_config
          )
          timeout_config = _effective_timeout(
              self.timeout_config, self.rpc_timeout_configs, req.rpc_name, proc_timeout_config
          )
          payload = _encode_input(req.input, req.rpc_name, req.proc_name)
          last_error: VdlError | None = None

          for attempt in range(1, retry_config.max_attempts + 1):
              headers: dict[str, str] = {
                  "content-type": "application/json",
                  "accept": "application/json",
              }
              headers.update(req.headers or {})
              try:
                  await self._apply_headers(req.rpc_name, headers, proc_header_providers)
              except VdlError:
                  raise
              except Exception as error:
                  raise as_error(error) from error

              request = HttpRequest(
                  method="POST",
                  url=self.base_url + proc.path,
                  headers=headers,
                  body=payload,
                  timeout=timeout_config.timeout if timeout_config.timeout > 0 else None,
              )

              error: VdlError | None = None
              default_retryable = True
              response: Any = None
              try:
                  result = _adapter_send(self.adapter, request)
                  if inspect.isawaitable(result):
                      if request.timeout:
                          result = await asyncio.wait_for(result, timeout=request.timeout)
                      else:
                          result = await result
                  response = result
              except TimeoutError:
                  error = VdlError(
                      "Request timeout",
                      category="TimeoutError",
                      code="REQUEST_TIMEOUT",
                      details={"attempt": attempt},
                  )
              except VdlError:
                  raise
              except Exception as send_error:
                  error = VdlError(
                      str(send_error) or send_error.__class__.__name__,
                      category="TransportError",
                      code="TRANSPORT_ERROR",
                  )

              if error is None:
                  if response is None:
                      error = VdlError(
                          "Empty response from transport",
                          category="HTTPError",
                          code="BAD_RESPONSE",
                      )
                  elif int(response.status) != 200:
                      error = VdlError(
                          f"Unexpected HTTP status: {int(response.status)}",
                          category="HTTPError",
                          code="BAD_STATUS",
                          details={"status": int(response.status)},
                      )
                      default_retryable = int(response.status) >= 500
                  else:
                      try:
                          envelope = _parse_envelope(
                              bytes(response.body), self.max_response_body_bytes
                          )
                      except VdlError as decode_error:
                          error = decode_error
                          default_retryable = False
                      else:
                          if envelope.get("ok") is True:
                              return envelope
                          try:
                              error = _error_from_envelope(envelope)
                          except VdlError as decode_error:
                              error = decode_error
                          default_retryable = False

              if attempt < retry_config.max_attempts and await self._should_retry(
                  retry_config,
                  RetryDecisionContext(
                      attempt=attempt,
                      max_attempts=retry_config.max_attempts,
                      error=error,
                      input=req.input,
                      proc=_clone_proc(proc),
                      default_retryable=default_retryable,
                  ),
              ):
                  last_error = error
                  delay = _calculate_backoff(retry_config, attempt)
                  if delay > 0:
                      await asyncio.sleep(delay)
                  continue
              raise error

          raise last_error or VdlError(
              "Unknown error", category="ClientError", code="UNKNOWN"
          )


  def _wrap_async_interceptor(interceptor: Any, nxt: Any) -> Any:
      async def call(req: RequestInfo) -> Any:
          result = interceptor(req, nxt)
          if inspect.isawaitable(result):
              result = await result
          return result

      return call


  class _AsyncProcBuilderBase:
      """Base class for generated asynchronous procedure builders."""

      def __init__(self, core: _AsyncCore, rpc_name: str, proc_name: str) -> None:
          self._core = core
          self._rpc_name = rpc_name
          self._proc_name = proc_name
          self._header_providers: list[Any] = []
          self._retry_config: RetryConfig | None = None
          self._timeout_config: TimeoutConfig | None = None

      def with_header(self, key: str, value: str) -> Self:
          """Adds a static header to this procedure call."""
          self._header_providers.append(
              lambda headers, k=key, v=value: headers.__setitem__(k, v)
          )
          return self

      def with_header_provider(self, provider: AsyncHeaderProvider) -> Self:
          """Adds a dynamic header provider to this procedure call."""
          self._header_providers.append(provider)
          return self

      def with_retry_config(self, config: RetryConfig) -> Self:
          """Sets the retry policy for this procedure call."""
          self._retry_config = config
          return self

      def with_retries(
          self,
          max_attempts: int = 3,
          *,
          initial_delay: float = 0.0,
          max_delay: float = 0.0,
          delay_multiplier: float = 1.0,
          jitter: float = 0.2,
          should_retry: Any = None,
      ) -> Self:
          """Configures retry behavior for this procedure call."""
          self._retry_config = RetryConfig(
              max_attempts=max_attempts,
              initial_delay=initial_delay,
              max_delay=max_delay,
              delay_multiplier=delay_multiplier,
              jitter=jitter,
              should_retry=should_retry,
          )
          return self

      def with_timeout_config(self, config: TimeoutConfig) -> Self:
          """Sets the timeout policy for this procedure call."""
          self._timeout_config = config
          return self

      def with_timeout(self, timeout: Any) -> Self:
          """Sets the timeout for this procedure call, in seconds."""
          self._timeout_config = (
              timeout if isinstance(timeout, TimeoutConfig) else TimeoutConfig(float(timeout))
          )
          return self

      async def _call(self, input_value: Any) -> dict[str, Any]:
          return await self._core.call_proc(
              self._rpc_name,
              self._proc_name,
              input_value,
              proc_header_providers=self._header_providers,
              retry_config=self._retry_config,
              timeout_config=self._timeout_config,
          )


  class _AsyncServiceBase:
      """Base class for generated asynchronous service accessors."""

      def __init__(self, core: _AsyncCore, rpc_name: str) -> None:
          self._core = core
          self._rpc_name = rpc_name

      def with_header(self, key: str, value: str) -> Self:
          """Adds a static default header for every request to this service."""
          self._core.set_rpc_header_provider(
              self._rpc_name, lambda headers, k=key, v=value: headers.__setitem__(k, v)
          )
          return self

      def with_header_provider(self, provider: AsyncHeaderProvider) -> Self:
          """Adds a dynamic default header provider for this service."""
          self._core.set_rpc_header_provider(self._rpc_name, provider)
          return self

      def with_interceptor(self, interceptor: AsyncInterceptor) -> Self:
          """Adds an interceptor for every request to this service."""
          self._core.add_rpc_interceptor(self._rpc_name, interceptor)
          return self

      def with_retry_config(self, config: RetryConfig) -> Self:
          """Sets the retry policy for procedures in this service."""
          self._core.set_rpc_retry_config(self._rpc_name, config)
          return self

      def with_retries(
          self,
          max_attempts: int = 3,
          *,
          initial_delay: float = 0.0,
          max_delay: float = 0.0,
          delay_multiplier: float = 1.0,
          jitter: float = 0.2,
          should_retry: Any = None,
      ) -> Self:
          """Configures the retry policy for this service."""
          self._core.set_rpc_retry_config(
              self._rpc_name,
              RetryConfig(
                  max_attempts=max_attempts,
                  initial_delay=initial_delay,
                  max_delay=max_delay,
                  delay_multiplier=delay_multiplier,
                  jitter=jitter,
                  should_retry=should_retry,
              ),
          )
          return self

      def with_timeout_config(self, config: TimeoutConfig) -> Self:
          """Sets the timeout policy for procedures in this service."""
          self._core.set_rpc_timeout_config(self._rpc_name, config)
          return self

      def with_timeout(self, timeout: Any) -> Self:
          """Sets the timeout for this service, in seconds."""
          config = (
              timeout if isinstance(timeout, TimeoutConfig) else TimeoutConfig(float(timeout))
          )
          self._core.set_rpc_timeout_config(self._rpc_name, config)
          return self
`);
