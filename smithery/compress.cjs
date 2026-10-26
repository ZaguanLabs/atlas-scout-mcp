"use strict";

const { createHash } = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const zlib = require("node:zlib");

const [repository, stage, version] = process.argv.slice(2);
if (!repository || !stage || !version) throw new Error("Expected repository, stage, and version");
const targets = {
  "darwin-arm64": ["aarch64-apple-darwin", "bitlantern"],
  "linux-x64": ["x86_64-unknown-linux-gnu", "bitlantern"],
  "win32-x64": ["x86_64-pc-windows-msvc", "bitlantern.exe"],
};
const manifest = { schemaVersion: 1, version, executables: {} };
for (const [platform, [target, binary]] of Object.entries(targets)) {
  const bytes = fs.readFileSync(path.join(repository, "dist", "staging", target, "server", binary));
  const compressed = zlib.brotliCompressSync(bytes, {
    params: {
      [zlib.constants.BROTLI_PARAM_QUALITY]: 11,
      [zlib.constants.BROTLI_PARAM_SIZE_HINT]: bytes.length,
    },
  });
  if (!zlib.brotliDecompressSync(compressed, { maxOutputLength: bytes.length }).equals(bytes)) {
    throw new Error(`Brotli round trip changed ${target}`);
  }
  const directory = path.join(stage, "server", "bin", target);
  fs.mkdirSync(directory, { recursive: true });
  fs.writeFileSync(path.join(directory, `${binary}.br`), compressed);
  const sha256 = createHash("sha256").update(bytes).digest("hex");
  manifest.executables[platform] = { bytes: bytes.length, sha256 };
  console.log(`${target}: ${bytes.length} -> ${compressed.length} bytes; native SHA-256 ${sha256}`);
}
fs.writeFileSync(path.join(stage, "server", "native-manifest.json"), JSON.stringify(manifest, null, 2) + "\n");
