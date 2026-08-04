# Atlas Scout Preview 27 MCPB release evidence

**Runtime:** `1.0.0-preview.27`

**MCP Registry name:** `io.github.ZaguanLabs/atlas-scout`

**Source release manifest SHA-256:**
`2cb96953f35d265d2b51cc0a7b7ef6fbe2067c9c5f93087092619f0965191d8f`

**MCPB CLI:** `@anthropic-ai/mcpb@2.1.2`

**GitHub MCPB release:**
<https://github.com/ZaguanLabs/atlas-scout-mcp/releases/tag/v1.0.0-preview.27>

**Official MCP Registry record:**
<https://registry.modelcontextprotocol.io/v0.1/servers/io.github.ZaguanLabs%2Fatlas-scout/versions/1.0.0-preview.27>

## Release assets

| Target | Bytes | MCPB SHA-256 | Embedded `atlas-scout` SHA-256 |
|---|---:|---|---|
| `aarch64-apple-darwin` | 7,014,047 | `9d0a932d163ae067570ef68b003990bc0707c1f497d40816d3f6ec5ed8ad25b3` | `84a39d6d7a0f5b9bb56d623a6e178363ca7db951db9f6c97a2627ea89bdeca58` |
| `aarch64-unknown-linux-gnu` | 8,156,823 | `14ea3cd49db4f66f1a207c98b2e043c04ac6f8fee095f8c6be947e254e4bab93` | `e2851c8705288bcc41a9d44c1581f44e16602677036d12647f8297f01b0d5403` |
| `x86_64-pc-windows-msvc` | 7,579,822 | `b49d57cfb24b6b6e5417ca8b1c43febf47ff229dbea229fc13c3d97af3dbb850` | `0720a96126c0ad46d44c70f4687210a3f94be2b2da9f0850593d3e984ec061b2` |
| `x86_64-unknown-linux-gnu` | 8,744,975 | `6fe07eebef4522116a1055237773c3aff2aaf6693eb114a1ef287536850e7e6f` | `1d2407ced7599e7d3683b74491c4176c66acf3a3d1fb5424557f320445bb6620` |

The Smithery universal MCPB contains macOS/ARM64, Linux/x86-64, and Windows/x86-64. It is
23,132,588 bytes with SHA-256
`eb5f4b849239ac8a49c1fdc4d7e84cd0467f47135b3af8bd8c11da4c0e02e056` and was published as
deployment `6ae4d255-4954-4a72-a143-c96553d0d41c`.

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
- The Smithery deployment exposes all 14 tools and the Preview 27 `symbol_schema` descriptions.
- Official Registry [workflow run 30942014586](https://github.com/ZaguanLabs/atlas-scout-mcp/actions/runs/30942014586)
  validated and published `server.json`; the resulting record is active and marked latest.
- Tag-triggered workflow run
  [30941936279](https://github.com/ZaguanLabs/atlas-scout-mcp/actions/runs/30941936279)
  reached the Registry before GitHub finished uploading the release assets and was rejected because
  the first MCPB URL still returned HTTP `404`. No Registry version was created by that failed run.
  The workflow is now manual-only so future publication begins after public asset verification.
- The release assets are not X.509-signed MCPB files. Integrity is enforced by
  the immutable SHA-256 values in `server.json`; the source release separately
  provides OpenPGP signatures and Sigstore provenance. Preview runtime binaries
  for macOS and Windows remain unsigned as disclosed in the product release.

Native launch validation for macOS ARM64, Linux ARM64, and Windows x86-64 was
inherited from the official Preview 27 release workflow; those targets were not
launched on the Linux x86-64 packaging workstation.
