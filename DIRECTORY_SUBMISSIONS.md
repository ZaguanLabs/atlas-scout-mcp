# Directory submission status

Status recorded on 2026-08-03 for Atlas Scout `1.0.0-preview.26`.

| Directory | Status | Evidence |
|---|---|---|
| Official MCP Registry | Published | [`io.github.ZaguanLabs/atlas-scout`](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.ZaguanLabs%2Fatlas-scout/versions/1.0.0-preview.26), published by [workflow run 30802655361](https://github.com/ZaguanLabs/atlas-scout-mcp/actions/runs/30802655361) |
| PulseMCP | Automatic intake pending | PulseMCP's submission page says it ingests the Official MCP Registry daily and processes new entries weekly. The Registry publication is therefore the submission of record. |
| Smithery | Published | [`zaguanlabs/atlas-scout`](https://smithery.ai/servers/zaguanlabs/atlas-scout), deployment `53dc0cd5-0826-4fa6-8579-3c24dc7c9520` |
| mcp.so | Submission updated; free review pending | [`chatmcp/mcpso#3397`](https://github.com/chatmcp/mcpso/issues/3397) |

## PulseMCP follow-up

Do not create a duplicate manual submission while the documented ingestion
window is still open. If Atlas Scout is not visible after 2026-08-08, use the
contact route on <https://www.pulsemcp.com/submit> and include the official
Registry record above.

## Smithery artifact scope

Smithery accepts only one latest MCPB artifact per stdio server and limits that
artifact to 25 MiB. The self-contained Smithery bundle therefore contains the
three most common native targets:

- macOS on ARM64
- Linux on x86-64
- Windows on x86-64

Linux ARM64 remains fully available from the official MCP Registry and GitHub
release as a target-specific MCPB package. The Smithery listing and bundle
manifest disclose this limitation.

The Smithery bundle requires Node.js 18 or newer only for its small platform
launcher. Atlas Scout itself remains one of the original, verified native
executables from the signed Preview 26 release.
