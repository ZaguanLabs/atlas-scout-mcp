#!/usr/bin/env node

"use strict";

const { spawn } = require("node:child_process");
const { createHash } = require("node:crypto");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { brotliDecompressSync } = require("node:zlib");

const executables = {
  "darwin-arm64": "aarch64-apple-darwin/bitlantern",
  "linux-x64": "x86_64-unknown-linux-gnu/bitlantern",
  "win32-x64": "x86_64-pc-windows-msvc/bitlantern.exe",
};

const platformKey = `${process.platform}-${process.arch}`;
const relativeExecutable = executables[platformKey];

if (!relativeExecutable) {
  console.error(
    `The Smithery Bit Lantern bundle does not provide a binary for ${process.platform}/${process.arch}. ` +
      "Use the target-specific MCPB packages at https://github.com/ZaguanLabs/atlas-scout-mcp/releases instead.",
  );
  process.exit(1);
}

let temporaryDirectory;
function cleanup() {
  if (!temporaryDirectory) return;
  try {
    fs.rmSync(temporaryDirectory, { recursive: true, force: true, maxRetries: 3, retryDelay: 100 });
    temporaryDirectory = undefined;
  } catch (error) {
    console.error(`Could not remove the temporary Bit Lantern executable: ${error.message}`);
  }
}
process.once("exit", cleanup);

let executable;
try {
  const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, "native-manifest.json"), "utf8"));
  const expected = manifest.executables?.[platformKey];
  if (manifest.schemaVersion !== 1 || !expected || !Number.isSafeInteger(expected.bytes) ||
      expected.bytes <= 0 || !/^[a-f0-9]{64}$/.test(expected.sha256)) {
    throw new Error("Invalid native executable metadata");
  }
  const bytes = brotliDecompressSync(
    fs.readFileSync(path.join(__dirname, "bin", `${relativeExecutable}.br`)),
    { maxOutputLength: expected.bytes },
  );
  if (bytes.length !== expected.bytes || createHash("sha256").update(bytes).digest("hex") !== expected.sha256) {
    throw new Error("Native executable SHA-256 or byte-length verification failed");
  }
  temporaryDirectory = fs.mkdtempSync(path.join(os.tmpdir(), "bitlantern-"));
  executable = path.join(temporaryDirectory, path.basename(relativeExecutable));
  fs.writeFileSync(executable, bytes, { mode: 0o700, flag: "wx" });
} catch (error) {
  console.error(`Failed to prepare Bit Lantern: ${error.message}`);
  process.exit(1);
}

const child = spawn(executable, process.argv.slice(2), {
  env: process.env,
  shell: false,
  stdio: "inherit",
  windowsHide: true,
});

child.on("error", (error) => {
  console.error(`Failed to start Bit Lantern: ${error.message}`);
  cleanup();
  process.exitCode = 1;
});

child.on("exit", (code, signal) => {
  cleanup();
  if (signal) {
    console.error(`Bit Lantern stopped after receiving ${signal}.`);
    process.exitCode = 1;
  } else {
    process.exitCode = code ?? 1;
  }
});

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => {
    if (!child.killed) child.kill(signal);
  });
}
