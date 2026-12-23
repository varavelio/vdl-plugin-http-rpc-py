import type { PluginOutputFile } from "@varavel/vdl-plugin-sdk";
import { dedent } from "@varavel/vdl-plugin-sdk/utils/strings";
import { buildPythonCommentLines } from "../../../../shared/comments";
import { renderPythonLiteral } from "../../../../shared/python-literals";
import type {
  GeneratorContext,
  ProcDescriptor,
  ServiceDescriptor,
} from "../../../model/types";
import { renderCatalogSource } from "../shared/catalog";
import {
  renderAsyncRuntimeSource,
  renderCoreSource,
  renderSyncRuntimeSource,
} from "./runtime";

/**
 * Generation flavor for one of the two generated client surfaces. Sync and
 * async facades share one template with different names, core types and
 * `await` placement, mirroring the dual Go/TypeScript implementations.
 */
interface Flavor {
  isAsync: boolean;
  coreType: string;
  adapterType: string;
  headerProviderType: string;
  interceptorType: string;
  serviceBase: string;
  builderBase: string;
  clientClass: string;
  builderClass: string;
  factoryName: string;
  rpcRegistryClass: string;
}

const SYNC_FLAVOR: Flavor = {
  isAsync: false,
  coreType: "_SyncCore",
  adapterType: "SyncHttpAdapter",
  headerProviderType: "SyncHeaderProvider",
  interceptorType: "SyncInterceptor",
  serviceBase: "_SyncServiceBase",
  builderBase: "_SyncProcBuilderBase",
  clientClass: "Client",
  builderClass: "ClientBuilder",
  factoryName: "NewClient",
  rpcRegistryClass: "_RpcRegistry",
};

const ASYNC_FLAVOR: Flavor = {
  isAsync: true,
  coreType: "_AsyncCore",
  adapterType: "AsyncHttpAdapter",
  headerProviderType: "AsyncHeaderProvider",
  interceptorType: "AsyncInterceptor",
  serviceBase: "_AsyncServiceBase",
  builderBase: "_AsyncProcBuilderBase",
  clientClass: "AsyncClient",
  builderClass: "AsyncClientBuilder",
  factoryName: "NewAsyncClient",
  rpcRegistryClass: "_AsyncRpcRegistry",
};

/**
 * Emits the generated Python HTTP-RPC client module (`client.py`).
 */
export function generateClientFile(
  context: GeneratorContext,
): PluginOutputFile {
  const sections: string[] = [
    renderModuleHeader(context),
    renderCoreSource(),
    renderCatalogSource(context),
    renderSyncRuntimeSource(),
    renderAsyncRuntimeSource(),
    renderFlavorFacade(SYNC_FLAVOR, context),
    renderFlavorFacade(ASYNC_FLAVOR, context),
    renderAllSection(context),
  ];

  return { path: "client.py", content: `${sections.join("\n\n\n")}\n` };
}

function renderModuleHeader(context: GeneratorContext): string {
  const lines: string[] = [
    '"""Generated VDL HTTP RPC Python client.',
    "",
    "Generated from the VPP-2 protocol. Data models are generated separately",
    "by varavelio/vdl-plugin-py. This module has zero third-party",
    "dependencies; the default transport uses urllib from the standard library.",
    '"""',
    "",
    "from __future__ import annotations",
    "",
    "import asyncio",
    "import copy",
    "import dataclasses",
    "import inspect",
    "import json",
    "import random",
    "import time",
    "import urllib.error",
    "import urllib.request",
    "from collections.abc import Awaitable, Callable, Mapping",
    "from dataclasses import dataclass, field, is_dataclass",
    "from datetime import datetime",
    "from enum import Enum",
    "from typing import Any, Protocol, Self, TypeVar",
  ];

  const typesImport = renderTypesImport(context);
  if (typesImport) {
    lines.push("", typesImport);
  }

  return lines.join("\n");
}

function renderTypesImport(context: GeneratorContext): string | undefined {
  const names: string[] = [];
  for (const proc of context.procs) {
    if (proc.inputTypeName && !names.includes(proc.inputTypeName)) {
      names.push(proc.inputTypeName);
    }
    if (proc.outputTypeName && !names.includes(proc.outputTypeName)) {
      names.push(proc.outputTypeName);
    }
  }
  if (names.length === 0) return undefined;

  const modulePath = context.options.typesImport || ".";
  const imports = names.map((name) => `    ${name},`).join("\n");
  return `from ${modulePath} import (\n${imports}\n)`;
}

function renderFlavorFacade(flavor: Flavor, context: GeneratorContext): string {
  const sections: string[] = [
    renderRootBuilder(flavor),
    renderClientClass(flavor),
    renderRpcRegistryClass(flavor, context),
  ];

  for (const service of context.services) {
    sections.push(renderServiceClass(flavor, service));
    sections.push(renderProcRegistryClass(flavor, service));
  }
  for (const proc of context.procs) {
    sections.push(renderProcBuilder(flavor, proc));
  }

  return sections.join("\n\n\n");
}

function serviceClassName(flavor: Flavor, service: ServiceDescriptor): string {
  return flavor.isAsync
    ? `Async${service.name}ServiceClient`
    : `${service.name}ServiceClient`;
}

function procRegistryClassName(
  flavor: Flavor,
  service: ServiceDescriptor,
): string {
  return flavor.isAsync
    ? `_Async${service.name}Procs`
    : `_${service.name}Procs`;
}

function builderClassName(flavor: Flavor, proc: ProcDescriptor): string {
  const base = `${proc.rpcName}${pascal(proc.name)}Builder`;
  return flavor.isAsync ? `_Async${base}` : `_${base}`;
}

function pascal(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function fill(template: string, values: Record<string, string>): string {
  let result = template;
  for (const token of Object.keys(values)) {
    result = result.split(token).join(values[token] as string);
  }
  return result;
}

function renderRootBuilder(flavor: Flavor): string {
  const template = dedent(/* python */ `
    class __BUILDER__:
        """Fluent builder for configuring a generated RPC client."""

        def __init__(self, base_url: str) -> None:
            self._base_url = base_url
            self._adapter: Any = None
            self._header_providers: list[__HEADER_PROVIDER__] = []
            self._interceptors: list[__INTERCEPTOR__] = []
            self._retry_config: RetryConfig | None = None
            self._timeout_config: TimeoutConfig | None = None
            self._max_response_body_bytes: int = DEFAULT_MAX_RESPONSE_BODY_BYTES

        def with_adapter(self, adapter: __ADAPTER__) -> Self:
            """Sets the HTTP adapter used by the client."""
            self._adapter = adapter
            return self

        def with_http_adapter(self, adapter: __ADAPTER__) -> Self:
            """Alias for 'with_adapter'."""
            return self.with_adapter(adapter)

        def with_global_header(self, key: str, value: str) -> Self:
            """Adds a static header that will be sent with every request."""
            self._header_providers.append(
                lambda headers, k=key, v=value: headers.__setitem__(k, v)
            )
            return self

        def with_header(self, key: str, value: str) -> Self:
            """Alias for 'with_global_header'."""
            return self.with_global_header(key, value)

        def with_header_provider(self, provider: __HEADER_PROVIDER__) -> Self:
            """Adds a dynamic header provider that runs before every request attempt."""
            self._header_providers.append(provider)
            return self

        def with_global_header_provider(self, provider: __HEADER_PROVIDER__) -> Self:
            """Alias for 'with_header_provider'."""
            return self.with_header_provider(provider)

        def with_interceptor(self, interceptor: __INTERCEPTOR__) -> Self:
            """Adds an interceptor around generated client execution."""
            self._interceptors.append(interceptor)
            return self

        def with_global_retry_config(self, config: RetryConfig) -> Self:
            """Sets the global default retry policy for generated procedures."""
            self._retry_config = config
            return self

        def with_retry_config(self, config: RetryConfig) -> Self:
            """Alias for 'with_global_retry_config'."""
            return self.with_global_retry_config(config)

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
            """Sets the global default retry policy from individual settings."""
            self._retry_config = RetryConfig(
                max_attempts=max_attempts,
                initial_delay=initial_delay,
                max_delay=max_delay,
                delay_multiplier=delay_multiplier,
                jitter=jitter,
                should_retry=should_retry,
            )
            return self

        def with_global_timeout_config(self, config: TimeoutConfig) -> Self:
            """Sets the global default timeout for generated procedures."""
            self._timeout_config = config
            return self

        def with_timeout_config(self, config: TimeoutConfig) -> Self:
            """Alias for 'with_global_timeout_config'."""
            return self.with_global_timeout_config(config)

        def with_timeout(self, timeout: Any) -> Self:
            """Sets the global timeout, in seconds or as a 'TimeoutConfig'."""
            self._timeout_config = (
                timeout if isinstance(timeout, TimeoutConfig) else TimeoutConfig(float(timeout))
            )
            return self

        def with_global_timeout(self, timeout: Any) -> Self:
            """Alias for 'with_timeout'."""
            return self.with_timeout(timeout)

        def with_max_response_body_bytes(self, max_bytes: int) -> Self:
            """Caps response body bytes accepted per call. Values <= 0 restore the 4 MiB default."""
            self._max_response_body_bytes = max_bytes
            return self

        def build(self) -> __CLIENT__:
            """Builds the configured client instance."""
            core = __CORE__(
                self._base_url,
                adapter=self._adapter,
                header_providers=self._header_providers,
                interceptors=self._interceptors,
                retry_config=self._retry_config,
                timeout_config=self._timeout_config,
                max_response_body_bytes=self._max_response_body_bytes,
            )
            return __CLIENT__(_core=core)


    def __FACTORY__(base_url: str) -> __BUILDER__:
        """Creates a new VDL HTTP RPC client builder."""
        return __BUILDER__(base_url)
  `);

  return fill(template.trim(), {
    __BUILDER__: flavor.builderClass,
    __CLIENT__: flavor.clientClass,
    __CORE__: flavor.coreType,
    __FACTORY__: flavor.factoryName,
    __ADAPTER__: flavor.adapterType,
    __HEADER_PROVIDER__: flavor.headerProviderType,
    __INTERCEPTOR__: flavor.interceptorType,
  });
}

function renderClientClass(flavor: Flavor): string {
  const sections = [
    `class ${flavor.clientClass}:`,
    `    """Main VDL HTTP RPC client exposing typed access to generated procedures."""`,
    "",
    "    def __init__(",
    "        self,",
    "        base_url: str | None = None,",
    "        *,",
    "        adapter: Any = None,",
    "        retry_config: RetryConfig | None = None,",
    "        timeout_config: TimeoutConfig | None = None,",
    "        max_response_body_bytes: int = DEFAULT_MAX_RESPONSE_BODY_BYTES,",
    `        _core: ${flavor.coreType} | None = None,`,
    "    ) -> None:",
    "        if _core is None:",
    "            if base_url is None:",
    `                raise ValueError("${flavor.clientClass} requires a base_url")`,
    `            _core = ${flavor.coreType}(`,
    "                base_url,",
    "                adapter=adapter,",
    "                retry_config=retry_config,",
    "                timeout_config=timeout_config,",
    "                max_response_body_bytes=max_response_body_bytes,",
    "            )",
    "        self._core = _core",
  ];

  sections.push(
    `        self._rpcs = ${flavor.rpcRegistryClass}(_core)`,
    "",
    "    @property",
    `    def rpcs(self) -> ${flavor.rpcRegistryClass}:`,
    "        return self._rpcs",
  );

  return sections.join("\n");
}

function renderServiceClass(
  flavor: Flavor,
  service: ServiceDescriptor,
): string {
  const comments = buildPythonCommentLines({
    doc: service.doc,
    annotations: service.annotations,
    fallback: `Client-side access point for the ${service.name} RPC service and its defaults.`,
  });

  const lines: string[] = [
    ...comments,
    `class ${serviceClassName(flavor, service)}(${flavor.serviceBase}):`,
    `    def __init__(self, core: ${flavor.coreType}) -> None:`,
    `        super().__init__(core, ${renderPythonLiteral(service.name)})`,
  ];

  lines.push(
    `        self._procs = ${procRegistryClassName(flavor, service)}(core)`,
    "",
    "    @property",
    `    def procs(self) -> ${procRegistryClassName(flavor, service)}:`,
    "        return self._procs",
  );

  return lines.join("\n");
}

function renderRpcRegistryClass(
  flavor: Flavor,
  context: GeneratorContext,
): string {
  const lines: string[] = [
    `class ${flavor.rpcRegistryClass}:`,
    `    """Registry exposing every generated HTTP RPC service."""`,
    "",
    `    def __init__(self, core: ${flavor.coreType}) -> None:`,
    "        self._core = core",
  ];

  for (const service of context.services) {
    const comments = buildPythonCommentLines({
      doc: service.doc,
      annotations: service.annotations,
      fallback: `Access the ${service.name} RPC service.`,
    }).map((line) => `    ${line}`);
    lines.push(
      "",
      ...comments,
      `    def ${service.pythonName}(self) -> ${serviceClassName(flavor, service)}:`,
      `        return ${serviceClassName(flavor, service)}(self._core)`,
    );
  }

  return lines.join("\n");
}

function renderProcRegistryClass(
  flavor: Flavor,
  service: ServiceDescriptor,
): string {
  const lines: string[] = [
    `class ${procRegistryClassName(flavor, service)}:`,
    `    """Registry exposing every generated procedure builder for ${service.name}."""`,
    "",
    `    def __init__(self, core: ${flavor.coreType}) -> None:`,
    "        self._core = core",
  ];

  for (const proc of service.procs) {
    const comments = buildPythonCommentLines({
      doc: proc.doc,
      annotations: proc.annotations,
      fallback: `Creates a call builder for ${proc.rpcName}.${proc.name}.`,
    }).map((line) => `    ${line}`);
    lines.push(
      "",
      ...comments,
      `    def ${proc.pythonName}(self) -> ${builderClassName(flavor, proc)}:`,
      `        return ${builderClassName(flavor, proc)}(self._core)`,
    );
  }

  return lines.join("\n");
}

function renderProcBuilder(flavor: Flavor, proc: ProcDescriptor): string {
  const comments = buildPythonCommentLines({
    doc: proc.doc,
    annotations: proc.annotations,
    fallback: `Executes ${proc.rpcName}.${proc.name}.`,
  }).map((line) => `    ${line}`);

  const awaitPrefix = flavor.isAsync ? "await " : "";
  const asyncPrefix = flavor.isAsync ? "async " : "";
  const inputSignature = proc.inputTypeName
    ? `input: ${proc.inputTypeName} | Mapping[str, Any]`
    : "input: None = None";
  const returnType = proc.outputTypeName ?? "None";

  const body: string[] = [];
  if (proc.inputTypeName) {
    body.push(
      `        typed_input = _validate_typed_input(input, ${proc.inputTypeName})`,
      `        envelope = ${awaitPrefix}self._call(typed_input)`,
    );
  } else {
    body.push(`        envelope = ${awaitPrefix}self._call(None)`);
  }
  if (proc.outputTypeName) {
    body.push(
      `        return _decode_output(envelope, ${proc.outputTypeName}, ${renderPythonLiteral(proc.rpcName)}, ${renderPythonLiteral(proc.name)})`,
    );
  } else {
    body.push("        return None");
  }

  return [
    `class ${builderClassName(flavor, proc)}(${flavor.builderBase}):`,
    `    def __init__(self, core: ${flavor.coreType}) -> None:`,
    `        super().__init__(core, ${renderPythonLiteral(proc.rpcName)}, ${renderPythonLiteral(proc.name)})`,
    "",
    ...comments,
    `    ${asyncPrefix}def execute(self, ${inputSignature}) -> ${returnType}:`,
    ...body,
  ].join("\n");
}

/**
 * Returns the curated public API names exported by both `client.py`
 * (`__all__`) and the package `__init__.py`. Only names a user genuinely
 * needs are listed: client/builders/factories, errors, adapter contract
 * types and defaults, configuration and callback types, catalog types and
 * catalogs, plus generated service client classes.
 */
function publicClientNames(context: GeneratorContext): string[] {
  const names: string[] = [
    "Annotation",
    "AsyncClient",
    "AsyncClientBuilder",
    "AsyncHeaderProvider",
    "AsyncHttpAdapter",
    "AsyncInterceptor",
    "AsyncInvoker",
    "AsyncRetryDecider",
    "Client",
    "ClientBuilder",
    "HttpRequest",
    "HttpResponse",
    "InvalidInputError",
    "InvalidOutputError",
    "NewAsyncClient",
    "NewClient",
    "ProcDefinition",
    "RequestInfo",
    "RetryConfig",
    "RetryDecisionContext",
    "StdlibAsyncHttpAdapter",
    "StdlibSyncHttpAdapter",
    "SyncHeaderProvider",
    "SyncHttpAdapter",
    "SyncInterceptor",
    "SyncInvoker",
    "SyncRetryDecider",
    "TimeoutConfig",
    "VDL_PATHS",
    "VDL_PROCS",
    "VdlError",
    "input_as",
  ];

  for (const service of context.services) {
    names.push(`${service.name}ServiceClient`);
    names.push(`Async${service.name}ServiceClient`);
  }

  return names.sort();
}

function renderAllAssignment(names: string[]): string {
  const entries = names
    .map((name) => `    ${JSON.stringify(name)},`)
    .join("\n");
  return ["__all__ = [", entries, "]"].join("\n");
}

function renderAllSection(context: GeneratorContext): string {
  return renderAllAssignment(publicClientNames(context));
}

/**
 * Emits the package `__init__.py` re-exporting the curated public API from
 * `.client`, so users import `from rpc_client import NewClient` instead of
 * reaching into the submodule.
 */
export function generateInitFile(context: GeneratorContext): PluginOutputFile {
  const names = publicClientNames(context);
  const imports = names.map((name) => `    ${name},`).join("\n");

  const content = [
    '"""Generated VDL HTTP RPC Python client package.',
    "",
    "The client implementation lives in `.client`; this package re-exports",
    "its curated public API for convenient imports.",
    '"""',
    "",
    "from .client import (",
    imports,
    ")",
    "",
    renderAllAssignment(names),
    "",
  ].join("\n");

  return { path: "__init__.py", content };
}
