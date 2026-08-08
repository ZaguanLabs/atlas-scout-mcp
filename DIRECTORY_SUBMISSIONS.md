# Directory submission status

Status recorded on 2026-08-08 for Atlas Scout `1.0.0-preview.28` before directory publication.

| Directory | Status | Evidence |
|---|---|---|
| Official MCP Registry | Pending | Exact target-specific MCPBs are built and validated; publication waits for the signed tag, GitHub prerelease, and independent public asset verification. |
| PulseMCP | Automatic intake pending | The Official MCP Registry publication will remain the primary submission route; no duplicate manual submission is claimed. |
| Smithery | Pending | The `23,320,553`-byte universal MCPB candidate is built and validated; no Preview 28 deployment is claimed yet. |
| mcp.so | Submission update pending | Existing free-review issue [`chatmcp/mcpso#3397`](https://github.com/chatmcp/mcpso/issues/3397) will be updated after the Registry and Smithery URLs identify Preview 28. |

## Smithery artifact scope

Smithery accepts only one latest MCPB artifact per stdio server and limits that artifact to 25 MiB.
The self-contained Smithery bundle therefore contains the three most common native targets:

- macOS on ARM64
- Linux on x86-64
- Windows on x86-64

Linux ARM64 remains fully available from the Official MCP Registry and GitHub release as a
target-specific MCPB package. The Smithery listing and bundle manifest disclose this limitation.

The Smithery bundle requires Node.js 18 or newer only for its small platform launcher. Atlas Scout
itself remains one of the original, verified native executables from the signed Preview 28 release.
