#!/usr/bin/env node

"use strict";

const { spawn } = require("node:child_process");
const path = require("node:path");

const executables = {
  "darwin-arm64": "aarch64-apple-darwin/atlas-scout",
  "linux-x64": "x86_64-unknown-linux-gnu/atlas-scout",
  "win32-x64": "x86_64-pc-windows-msvc/atlas-scout.exe",
};

const platformKey = `${process.platform}-${process.arch}`;
const relativeExecutable = executables[platformKey];

if (!relativeExecutable) {
  console.error(
    `The Smithery Atlas Scout bundle does not provide a binary for ${process.platform}/${process.arch}. ` +
      "Use the target-specific MCPB packages at https://github.com/ZaguanLabs/atlas-scout-mcp/releases instead.",
  );
  process.exit(1);
}

const executable = path.join(__dirname, "bin", relativeExecutable);
const child = spawn(executable, process.argv.slice(2), {
  env: process.env,
  shell: false,
  stdio: "inherit",
  windowsHide: true,
});

child.on("error", (error) => {
  console.error(`Failed to start Atlas Scout: ${error.message}`);
  process.exit(1);
});

child.on("exit", (code, signal) => {
  if (signal) {
    console.error(`Atlas Scout stopped after receiving ${signal}.`);
    process.exit(1);
  }
  process.exit(code ?? 1);
});

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => {
    if (!child.killed) child.kill(signal);
  });
}
