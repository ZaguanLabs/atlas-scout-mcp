# Atlas Scout Preview 26 MCPB release evidence

**Runtime:** `1.0.0-preview.26`

**MCP Registry name:** `io.github.ZaguanLabs/atlas-scout`

**Source release manifest SHA-256:**
`6f09cfaa5b789dde61bf5b98fb9a39022c9e0684261261ba4d5a1769cf229128`

**MCPB CLI:** `@anthropic-ai/mcpb@2.1.2`

**GitHub MCPB release:**
<https://github.com/ZaguanLabs/atlas-scout-mcp/releases/tag/v1.0.0-preview.26>

**Official MCP Registry record:**
<https://registry.modelcontextprotocol.io/v0.1/servers/io.github.ZaguanLabs%2Fatlas-scout/versions/1.0.0-preview.26>

## Release assets

| Target | Bytes | MCPB SHA-256 | Embedded `atlas-scout` SHA-256 |
|---|---:|---|---|
| `aarch64-apple-darwin` | 6,987,926 | `051dc0c8e84743b845e522e37d511927e5d015b95aaa6d2eeb25fb6bb10e3f5e` | `ff80d00ad33611a32a0010094bef901d9d3cc8a0ee6955f25408792dd4a3d339` |
| `aarch64-unknown-linux-gnu` | 8,132,289 | `166b010db6e860438e379f61e7149c175469c3f7001d3f2d2f49736ddd1f6b37` | `1449f577f047db903ea18df44a83892322a7e0ff7ea883eb8d057c16e2e0f792` |
| `x86_64-pc-windows-msvc` | 7,555,764 | `c42592163e3a8e71b817f887bf600198021e8cd8f3210d3115f4985c307eafd9` | `3df51def0d22276a1b9357eb143b8487e5b2f7875ccddab776847a06a6e5b1d1` |
| `x86_64-unknown-linux-gnu` | 8,720,419 | `13d46e4971cb3ee8a7f42afcea37bb95c192cd17079d2d7507ffd6bc20abd03c` | `df7c68ee0f64a3048884debe65eecf8776d2bf3e4bbfbd118b241cfee34cfe86` |

The Smithery universal MCPB contains macOS/ARM64, Linux/x86-64, and Windows/x86-64. It is
23,057,882 bytes with SHA-256
`7bcf25176e02858ab4243d6d312facb234a544ec74d1ff3051e77d1045cd4701` and was published as
deployment `53dc0cd5-0826-4fa6-8579-3c24dc7c9520`.

Each source release archive matched the target, filename, byte length, and
SHA-256 locked in `release-lock.json` and the signed public `release.json` before
its native MCP executable was extracted.

## Validation

- All four generated manifests passed the MCPB `0.3` schema through the pinned
  official CLI.
- All four packages passed their generated `SHA256SUMS` verification.
- The Linux x86-64 ZIP entry retained Unix mode `0755` for
  `server/atlas-scout`.
- The bundled Linux x86-64 executable completed an MCP `initialize` request
  using protocol `2025-06-18` and returned its complete `tools/list` response.
- The Smithery deployment exposes all 14 tools and the Preview 26 `symbol_schema` descriptions.
- Official Registry [workflow run 30802655361](https://github.com/ZaguanLabs/atlas-scout-mcp/actions/runs/30802655361)
  validated and published `server.json`; the resulting record is active and marked latest.
- The release assets are not X.509-signed MCPB files. Integrity is enforced by
  the immutable SHA-256 values in `server.json`; the source release separately
  provides OpenPGP signatures and Sigstore provenance. Preview runtime binaries
  for macOS and Windows remain unsigned as disclosed in the product release.

Native launch validation for macOS ARM64, Linux ARM64, and Windows x86-64 was
inherited from the official Preview 26 release workflow; those targets were not
launched on the Linux x86-64 packaging workstation.
