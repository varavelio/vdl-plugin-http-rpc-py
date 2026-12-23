import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, rmSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { beforeAll, describe, it } from "vitest";

const repoRoot = resolve(__dirname, "..");
const fixturesDir = resolve(__dirname, "fixtures");
const localVdlBin = resolve(repoRoot, "node_modules/.bin/vdl");

// Generated output directories used by the fixtures. Models and the RPC
// client normally live in separate packages (`gen_types/`, `rpc_client/`);
// same-package fixtures share `gen/`, and the interop fixture also
// generates the TypeScript server under `gen_ts/`.
const outputDirs = ["gen_types", "rpc_client", "gen_ts", "gen"];

const fixtures = listFixtures(fixturesDir);

describe("E2E: VDL HTTP RPC Python", () => {
  beforeAll(() => {
    runCommand("npm", ["run", "build"], repoRoot, "pipe");
  });

  it.each(fixtures)("builds fixture: %s", (fixtureName) => {
    const fixturePath = join(fixturesDir, fixtureName);

    // Each fixture runs through the full flow, like the Go/TypeScript
    // HTTP-RPC plugins: clean -> generate -> compile -> runtime.
    cleanGeneratedOutput(fixturePath);
    runFixtureGeneration(fixturePath);
    runFixtureCompile(fixturePath);
    runFixtureRuntime(fixturePath);
  });
});

function listFixtures(rootDir: string): string[] {
  // A directory participates in E2E only if it has its own VDL config file.
  return readdirSync(rootDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .filter((name) => existsSync(join(rootDir, name, "vdl.config.vdl")))
    .sort();
}

function cleanGeneratedOutput(fixturePath: string): void {
  for (const dir of outputDirs) {
    const dirPath = join(fixturePath, dir);
    if (existsSync(dirPath)) {
      rmSync(dirPath, { recursive: true, force: true });
    }
  }
}

function runFixtureGeneration(fixturePath: string): void {
  runCommand(localVdlBin, ["generate"], fixturePath, "pipe");
}

function runFixtureCompile(fixturePath: string): void {
  const generatedPythonFiles = collectGeneratedPythonFiles(fixturePath);
  if (generatedPythonFiles.length === 0) {
    return;
  }
  runCommand(
    "python3",
    ["-m", "py_compile", ...generatedPythonFiles],
    fixturePath,
    "pipe",
  );
}

function runFixtureRuntime(fixturePath: string): void {
  // Fixtures assert behavior in `main.py`; servers come from
  // `e2e/helpers/rpc_server.py` (or the generated TypeScript server in
  // the interop fixture).
  if (existsSync(join(fixturePath, "main.py"))) {
    runCommand("python3", ["main.py"], fixturePath, "inherit");
  }
}

function collectGeneratedPythonFiles(fixturePath: string): string[] {
  const files: string[] = [];

  for (const dir of outputDirs) {
    const rootDir = join(fixturePath, dir);
    if (!existsSync(rootDir)) continue;

    const pendingDirs = [rootDir];
    while (pendingDirs.length > 0) {
      const currentDir = pendingDirs.pop();
      if (!currentDir) continue;

      for (const entry of readdirSync(currentDir, { withFileTypes: true })) {
        const absolutePath = join(currentDir, entry.name);
        if (entry.isDirectory()) {
          pendingDirs.push(absolutePath);
        } else if (entry.isFile() && entry.name.endsWith(".py")) {
          files.push(`./${relative(fixturePath, absolutePath)}`);
        }
      }
    }
  }

  return files.sort();
}

function runCommand(
  command: string,
  args: string[],
  cwd: string,
  stdio: "inherit" | "pipe",
): void {
  execFileSync(command, args, { cwd, stdio });
}
