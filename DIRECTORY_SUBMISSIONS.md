# Directory submission status

Status prepared on 2026-08-17 for Atlas Scout `1.0.0-preview.29` before directory publication.

| Directory | Status | Evidence |
|---|---|---|
| Official MCP Registry | Pending | Publish only after the signed tag, GitHub prerelease, and fresh public asset verification. |
| PulseMCP | Automatic intake pending | The Official MCP Registry record remains the primary submission route; do not claim ingestion before it is visible. |
| Smithery | Pending | The validated universal MCPB is frozen at SHA-256 `043a439c59cd52b3dda3a29c263fb9694c3b229fdbfcf1302b7564963c989415`. |
| mcp.so | Existing submission awaiting update | Update [`chatmcp/mcpso#3397`](https://github.com/chatmcp/mcpso/issues/3397) after the public GitHub, Registry, and Smithery URLs resolve. |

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
