# Smithery publishing notes

Build and validate the Smithery-specific MCPB artifact with:

```bash
./scripts/build-smithery-mcpb.sh
```

The output is
`dist/smithery/atlas-scout-mcp-1.0.0-preview.26-universal.mcpb`.

## Why the documented API is used

Smithery CLI 4.11.1 converts optional MCPB `tools` summaries directly into MCP
tool definitions. MCPB manifest schema 0.3 permits only `name` and
`description` in those summaries, while Smithery requires every converted tool
to contain an `inputSchema`. Publishing a standards-valid bundle with summaries
therefore returns a 400 validation error. Removing the optional summaries makes
the CLI hit a separate `No values to set` error.

The Smithery API supports the correct separation: upload the standards-valid
MCPB bundle and provide a complete static server card in the multipart
`payload`. This is the route used for the published release.

The release endpoint is:

```text
PUT https://api.smithery.ai/servers/zaguanlabs%2Fatlas-scout/releases
```

Its JSON-encoded multipart `payload` has `type` set to `stdio`, `runtime` set to
`node`, and a `serverCard` containing `serverInfo` plus MCP-compliant tool
objects with `inputSchema` values. The bundle is sent in the multipart `bundle`
field. Authentication uses `Authorization: Bearer $SMITHERY_API_KEY`; never
commit or print that value.

After publishing, update the server metadata through:

```text
PATCH https://api.smithery.ai/servers/zaguanlabs%2Fatlas-scout
```

The public record can be verified without authentication:

```bash
curl --fail https://api.smithery.ai/servers/zaguanlabs/atlas-scout
```
