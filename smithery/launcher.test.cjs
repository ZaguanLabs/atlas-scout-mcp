"use strict";

const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const { createHash } = require("node:crypto");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");
const { brotliCompressSync } = require("node:zlib");

function fixture(change) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "bitlantern-launcher-test-"));
  const server = path.join(root, "server");
  const temporary = path.join(root, "temporary");
  fs.mkdirSync(server);
  fs.mkdirSync(temporary);
  const targets = { "darwin-arm64": "aarch64-apple-darwin/bitlantern", "linux-x64": "x86_64-unknown-linux-gnu/bitlantern", "win32-x64": "x86_64-pc-windows-msvc/bitlantern.exe" };
  const key = `${process.platform}-${process.arch}`;
  const relative = targets[key];
  assert.ok(relative, "test host must be a supported bundle target");
  const bytes = Buffer.from('#!/bin/sh\nprintf "%s\\n" "$0" "$@"\n');
  const state = { compressed: brotliCompressSync(bytes), bytes: bytes.length, sha256: createHash("sha256").update(bytes).digest("hex") };
  change?.(state, bytes);
  const destination = path.join(server, "bin", relative + ".br");
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.writeFileSync(destination, state.compressed);
  fs.writeFileSync(path.join(server, "native-manifest.json"), JSON.stringify({ schemaVersion: 1, executables: { [key]: { bytes: state.bytes, sha256: state.sha256 } } }));
  fs.copyFileSync(path.join(__dirname, "launcher.cjs"), path.join(server, "launcher.cjs"));
  const result = spawnSync(process.execPath, [path.join(server, "launcher.cjs"), "mcp", "--workspace", "a workspace"], { encoding: "utf8", env: { ...process.env, TMPDIR: temporary, TMP: temporary, TEMP: temporary } });
  return { root, temporary, result };
}

test("launches exact decoded bytes, preserves arguments, and removes its private directory", { skip: process.platform === "win32" }, () => {
  const f = fixture();
  try {
    assert.equal(f.result.status, 0, f.result.stderr);
    const [executable, ...args] = f.result.stdout.trim().split("\n");
    assert.ok(executable.startsWith(path.join(f.temporary, "bitlantern-")));
    assert.deepEqual(args, ["mcp", "--workspace", "a workspace"]);
    assert.equal(fs.existsSync(path.dirname(executable)), false);
    assert.deepEqual(fs.readdirSync(f.temporary), []);
  } finally { fs.rmSync(f.root, { recursive: true, force: true }); }
});

for (const [name, change] of [
  ["same-length payload tampering", (s, bytes) => { const changed = Buffer.from(bytes); changed[changed.length - 2] ^= 1; s.compressed = brotliCompressSync(changed); }],
  ["declared output-size overflow", (s) => { s.bytes -= 1; }],
  ["invalid compressed payload", (s) => { s.compressed = Buffer.from("not a Brotli executable"); }],
]) {
  test(`rejects ${name} before writing or launching an executable`, () => {
    const f = fixture(change);
    try {
      assert.equal(f.result.status, 1);
      assert.match(f.result.stderr, /Failed to prepare Bit Lantern/);
      assert.equal(f.result.stdout, "");
      assert.deepEqual(fs.readdirSync(f.temporary), []);
    } finally { fs.rmSync(f.root, { recursive: true, force: true }); }
  });
}
