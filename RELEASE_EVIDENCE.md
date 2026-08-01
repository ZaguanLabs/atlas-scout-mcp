# Atlas Scout Preview 25 MCPB release evidence

**Runtime:** `1.0.0-preview.25`

**MCP Registry name:** `io.github.ZaguanLabs/atlas-scout`

**Source release manifest SHA-256:**
`d6326fa324c74947f9d8afa59f267aeb890aec66a28938a1a30289a0a5ce4f92`

**MCPB CLI:** `@anthropic-ai/mcpb@2.1.2`

## Release assets

| Target | Bytes | MCPB SHA-256 | Embedded `atlas-scout` SHA-256 |
|---|---:|---|---|
| `aarch64-apple-darwin` | 6,780,984 | `cfd13b88e5eb10a62153b39aeb7bcce8f70bebeee11642573aaa5078b1d89a08` | `0aa0e53e9fa31e4d3b0e17e3ac6580688399e7031ffc9164222b0f6190ca6082` |
| `aarch64-unknown-linux-gnu` | 7,919,418 | `1445860b45466164eed1a9b223dc2ce9f9c16e9350918b5042507750300b4692` | `da4696517c53c81e3c533d04c1a97c201f58cb2abcd2067238944909672a3d6c` |
| `x86_64-pc-windows-msvc` | 7,314,187 | `a5c7c8e843158127f8167f7a3488fffa76b807acaef539b9dda68af3a087301c` | `aeb75f47b63bf2f51d1becf4a9c5002e25fbd9925245212741ae22e731706d9d` |
| `x86_64-unknown-linux-gnu` | 8,478,167 | `348a880b83dd32aedcc2c8fc0dacb87ae046dcddaf1ccf6f3e47a6ffc708e34b` | `92cdf1b5503f6eaacd89f3c15c4585e5ff8128e8fbc2b9430f709174b7a22ac0` |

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
- The release assets are not X.509-signed MCPB files. Integrity is enforced by
  the immutable SHA-256 values in `server.json`; the source release separately
  provides OpenPGP signatures and Sigstore provenance. Preview runtime binaries
  for macOS and Windows remain unsigned as disclosed in the product release.

Native launch validation for macOS ARM64, Linux ARM64, and Windows x86-64 was
inherited from the official Preview 25 release workflow; those targets were not
launched on the Linux x86-64 packaging workstation.
