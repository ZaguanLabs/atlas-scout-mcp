# Atlas Scout Preview 28 MCPB release evidence

**Runtime:** `1.0.0-preview.28`

**MCP Registry name:** `io.github.ZaguanLabs/atlas-scout`

**Source release manifest SHA-256:**
`4b61be82939c6337c3132c26c4bc8cd250b4c988a42723a35a27ee1f5f4a46b4`

**MCPB CLI:** `@anthropic-ai/mcpb@2.1.2`

**Expected GitHub MCPB release:**
<https://github.com/ZaguanLabs/atlas-scout-mcp/releases/tag/v1.0.0-preview.28>

**Expected Official MCP Registry record:**
<https://registry.modelcontextprotocol.io/v0.1/servers/io.github.ZaguanLabs%2Fatlas-scout/versions/1.0.0-preview.28>

## Immutable package candidates

| Target | Bytes | MCPB SHA-256 | Embedded `atlas-scout` SHA-256 |
|---|---:|---|---|
| `aarch64-apple-darwin` | 7,067,442 | `b5bda05ac31eb7929ae401c14af5426a1542b572888ad835e8d8e884001d795c` | `1893c8987df52c0fd6940391494ba93aff0b67829da7119f2a09250ca3dc2d09` |
| `aarch64-unknown-linux-gnu` | 8,211,435 | `2413c0e306cf5e2e11703ffc801d4422d9586832b6fee3aa50d8348337d2b739` | `6600980fa0a6ef63fb9145314eaa28ea5f92b17aed7151599458a57508381221` |
| `x86_64-pc-windows-msvc` | 7,641,140 | `117964a3ce8545f951311a1e797d00a5aae44e5c946d0391c99fbdc26881f513` | `eb214b70f689f54daf5a534aa8c6c2d774ceff583fd83bcdc76377ca23074859` |
| `x86_64-unknown-linux-gnu` | 8,812,573 | `3aa369b549337c4789aa066fef366d697b35c2692fc6e704f8258c8be84ce167` | `5bfa61c7e3eb5f9e18bba41b0a3aba9b2042bbace82f9880356f80457d1688a7` |

The Smithery universal MCPB candidate contains macOS/ARM64, Linux/x86-64, and Windows/x86-64. It
is `23,320,553` bytes with SHA-256
`488031f79c62b3e8fa8f52c77b71f31d0dd3de9e33c16ff4e5548834920dc8da`. Publication and deployment
identity remain pending until the exact candidate is accepted by Smithery.

Each source release archive matched the target, filename, byte length, and SHA-256 locked in
`release-lock.json` and the signed public `release.json` before its native MCP executable was
extracted.

## Validation before publication

- All four generated manifests passed the MCPB `0.3` schema through the pinned official CLI.
- All four packages passed their generated `SHA256SUMS` verification.
- The Linux x86-64 ZIP entry retained Unix mode `0755` for `server/atlas-scout`.
- The bundled Linux x86-64 executable completed MCP `initialize` using protocol `2025-11-25`,
  identified itself as `1.0.0-preview.28`, and returned all 14 tools with object input schemas.
- The universal Smithery manifest passed the same pinned MCPB validator and remained below the
  25-MiB upload limit.
- GitHub prerelease upload, public byte verification, Official Registry publication, and Smithery
  publication remain pending at this signed-package stage.
- The release assets are not X.509-signed MCPB files. Integrity is enforced by the immutable
  SHA-256 values in `server.json`; the source release separately provides OpenPGP signatures and
  Sigstore provenance. Preview runtime binaries for macOS and Windows remain unsigned as disclosed
  in the product release.

Native launch validation for macOS ARM64, Linux ARM64, and Windows x86-64 was inherited from the
official Preview 28 native release workflow; those targets were not launched on the Linux x86-64
packaging workstation.
