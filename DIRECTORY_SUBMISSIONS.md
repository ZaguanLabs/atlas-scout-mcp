# Directory submission status

Status recorded on 2026-08-08 for Atlas Scout `1.0.0-preview.28` after directory publication.

| Directory | Status | Evidence |
|---|---|---|
| Official MCP Registry | Published | [`io.github.ZaguanLabs/atlas-scout`](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.ZaguanLabs%2Fatlas-scout/versions/1.0.0-preview.28), published by [workflow run 31250468857](https://github.com/ZaguanLabs/atlas-scout-mcp/actions/runs/31250468857); active and marked latest |
| PulseMCP | Automatic intake pending | A public directory search on 2026-08-08 did not find Atlas Scout. The Official MCP Registry record remains the primary submission route; no duplicate manual submission is claimed during the ingestion window. |
| Smithery | Published | [`zaguanlabs/atlas-scout`](https://smithery.ai/servers/zaguanlabs/atlas-scout), deployment `2c7b0928-0a9c-4070-a5b2-8428f087b08f`; 14 complete tool schemas verified publicly |
| mcp.so | Submission updated; free review pending | Existing issue [`chatmcp/mcpso#3397`](https://github.com/chatmcp/mcpso/issues/3397) was updated to Preview 28 on 2026-08-08; it remains open. |

## PulseMCP follow-up

Do not create a duplicate manual submission during the documented ingestion window. If Atlas Scout
remains absent after one complete registry-ingestion cycle, use the maintained PulseMCP submission
route and include the exact Official Registry record above.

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
