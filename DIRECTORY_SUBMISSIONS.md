# Bit Lantern Preview 30 publication record

Status: native Preview 30 is public; qualified MCPB assets are frozen. Registry, Smithery, and directory updates follow publication.
Version: `1.0.0-preview.30`

The existing Official Registry identity `io.github.ZaguanLabs/atlas-scout`, Smithery identity
`zaguanlabs/atlas-scout`, GitHub repository, and MCP.so submission remain stable through the
rebrand. Display names and the new package/runtime identity use Bit Lantern.

## Previous release record

# Directory submission status

Status verified on 2026-08-17 for Atlas Scout `1.0.0-preview.29` after directory publication.

| Directory | Status | Evidence |
|---|---|---|
| Official MCP Registry | Published | Preview 29 is `active` and `isLatest: true`; workflow [`32059454803`](https://github.com/ZaguanLabs/atlas-scout-mcp/actions/runs/32059454803) and all four package hashes were verified. |
| PulseMCP | Automatic intake pending | The Official MCP Registry record remains the primary submission route; do not claim ingestion before it is visible. |
| Smithery | Published | Deployment `b9661f31-f732-495f-b175-d467d8e21b36` is `SUCCESS`; a fresh public bundle download matched SHA-256 `043a439c59cd52b3dda3a29c263fb9694c3b229fdbfcf1302b7564963c989415`. |
| mcp.so | Submission updated | [`chatmcp/mcpso#3397`](https://github.com/chatmcp/mcpso/issues/3397) names Preview 29 and links the verified public records. |

## PulseMCP follow-up

Do not create a duplicate manual submission during the documented ingestion window. If Atlas Scout
remains absent after one complete registry-ingestion cycle, use the maintained PulseMCP submission
route and include the exact Official MCP Registry record.

## Smithery artifact scope

Smithery accepts only one latest MCPB artifact per stdio server and limits that artifact to 25 MiB.
The self-contained Smithery bundle therefore contains the three most common native targets:

- macOS on ARM64
- Linux on x86-64
- Windows on x86-64

Linux ARM64 remains fully available from the Official MCP Registry and GitHub release as a
target-specific MCPB package. The Smithery listing and bundle manifest disclose this limitation.

The Smithery bundle requires Node.js 18 or newer only for its small platform launcher. Atlas Scout
itself remains one of the original, verified native executables from the signed Preview 29 release.
