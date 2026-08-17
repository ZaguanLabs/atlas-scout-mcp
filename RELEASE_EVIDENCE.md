# Atlas Scout Preview 29 MCPB release evidence

**Runtime:** `1.0.0-preview.29`

**MCP Registry name:** `io.github.ZaguanLabs/atlas-scout`

**Source release manifest SHA-256:**
`4aaba3a233fbcfa03b366f770922d0ee8ab498d26b5d98614018e06272fb1ca5`

**MCPB CLI:** `@anthropic-ai/mcpb@2.1.2`

**GitHub MCPB release:**
[`v1.0.0-preview.29`](https://github.com/ZaguanLabs/atlas-scout-mcp/releases/tag/v1.0.0-preview.29)

**Official MCP Registry record:**
[`io.github.ZaguanLabs/atlas-scout@1.0.0-preview.29`](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.ZaguanLabs%2Fatlas-scout/versions/1.0.0-preview.29)

## Immutable package candidates

| Target | Bytes | MCPB SHA-256 | Embedded `atlas-scout` SHA-256 |
|---|---:|---|---|
| `aarch64-apple-darwin` | 7,145,393 | `1cc4298a2c45525ff7f21e5ace4e7b7fb09533d89858b90006c4b4c6d10cea40` | `ff76900376a7df2ff2c9088279db87aa2f2dfafaef12a36ee49dd4e4c859f438` |
| `aarch64-unknown-linux-gnu` | 8,288,930 | `aa5ea2f06430b96fecccb48c9e2d8800906913cc336a56021f8ffaa3f3f81a1a` | `7b1e6feb65a3e999f17463a2d0d18a75d745b44ab7c62636a4541c75a2fc59ee` |
| `x86_64-pc-windows-msvc` | 7,733,544 | `94eacd71d2a75cb09930a3f6d600d12f230f688406f941870f161f47683e21fe` | `37f3d377166a5773f3da023a8a37ff864ca11fa2c78d52f6879ea88d3dc1e256` |
| `x86_64-unknown-linux-gnu` | 8,900,630 | `30d5a218878f4b008ecbe2b215237292401151b8f4bfb8097afd2a892b127b57` | `ed3165998c9c5a7532eae7f1496ea70c45a243bd3a537ad4b0c22a7d3c71b324` |

The prepared Smithery universal MCPB contains macOS/ARM64, Linux/x86-64, and Windows/x86-64. It
is `23,578,947` bytes with SHA-256
`043a439c59cd52b3dda3a29c263fb9694c3b229fdbfcf1302b7564963c989415`.

Each source release archive matched the target, filename, byte length, and SHA-256 locked in
`release-lock.json` and the signed public `release.json` before its native MCP executable was
extracted.

## Validation and publication

- All four generated manifests passed the MCPB `0.3` schema through the pinned official CLI.
- All four packages passed their generated `SHA256SUMS` verification.
- Package inventories contain only the target executable, manifest, approved notices, and legal
  files; the Linux x86-64 entry retained executable mode.
- The bundled Linux x86-64 executable completed MCP `initialize` using protocol `2025-11-25`,
  identified itself as `1.0.0-preview.29`, and returned all 14 tools with object input schemas.
- The universal Smithery manifest passed the same pinned MCPB validator and remained below the
  25-MiB upload limit.
- The signed tag resolves to release commit
  `c2ca8a845acc8b8a669feb7fb310c4e132cc4a9c`; its annotated tag object is
  `e9fa39725141fb946d91034aa247a3c0e7981e86`.
- GitHub published exactly four target-specific MCPB assets plus `SHA256SUMS`. A fresh download
  reproduced every immutable package digest in this document and passed the downloaded checksum
  file.
- [Official MCP Registry workflow `32059454803`](https://github.com/ZaguanLabs/atlas-scout-mcp/actions/runs/32059454803)
  completed successfully from release commit `c2ca8a845acc8b8a669feb7fb310c4e132cc4a9c`.
  The production Registry API reports Preview 29 as `active` and `isLatest: true`; all four
  published package URLs and SHA-256 values match `server.json`.
- Smithery deployment `b9661f31-f732-495f-b175-d467d8e21b36` completed with status `SUCCESS`.
  Its public record exposes all 14 tools, and downloading its latest bundle reproduced SHA-256
  `043a439c59cd52b3dda3a29c263fb9694c3b229fdbfcf1302b7564963c989415`.
- The existing [mcp.so submission](https://github.com/chatmcp/mcpso/issues/3397) now names Preview
  29 and links the verified GitHub, Official Registry, and Smithery records.
- The release assets are not X.509-signed MCPB files. Integrity is enforced by the immutable
  SHA-256 values in `server.json`; the source release separately provides OpenPGP signatures and
  Sigstore provenance. Preview runtime binaries for macOS and Windows remain unsigned as disclosed
  in the product release.

Native launch validation for macOS ARM64, Linux ARM64, and Windows x86-64 was inherited from the
official Preview 29 native release workflow; those targets were not launched on the Linux x86-64
packaging workstation.
