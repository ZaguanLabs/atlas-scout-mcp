# Smithery publishing notes

**2026-11-26.** The authenticated Preview 31 upload returned HTTP 403 with `Missing required permission: servers:write`. The public listing still serves Preview 29. The four Preview 31 target bundles are available through GitHub and the Official MCP Registry.

**2026-10-26 service block:** the documented upload returned HTTP 403 with
`Updating servers has been removed. Contact support@smithery.ai.` No Preview 30
deployment was accepted. Preserve the frozen bundle and existing server; resolve
update access with Smithery before using the conditional procedure below. The
public listing remains on Preview 29.

Build and validate the Smithery-specific MCPB artifact with:

```bash
./scripts/build-smithery-mcpb.sh
```

The output is
`dist/smithery/bitlantern-mcp-1.0.0-preview.31-universal.mcpb`.

The three native executables are Brotli-compressed to fit the 25-MiB limit.
Node.js 18+ decompresses only the selected target, verifies its exact native
SHA-256 and byte length, and launches it in a private temporary directory.
The directory is removed when the process exits. No native bytes are stripped,
rebuilt, or downloaded at startup. A writable temporary directory is required.

Before the final build, run `node --test smithery/launcher.test.cjs`. After the
build, compare all three decoded executables with the verified target-specific
staging copies and exercise the Linux launcher with a real MCP handshake.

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

Capture the static card in a clean unactivated state. Preview 31 exposes six
Free tools with complete input schemas. A licensed workstation's fourteen-tool
Pro catalog must not be published as the default Free catalog.

After publishing, update the server metadata through:

```text
PATCH https://api.smithery.ai/servers/zaguanlabs%2Fatlas-scout
```

The public record can be verified without authentication:

```bash
curl --fail https://api.smithery.ai/servers/zaguanlabs/atlas-scout
```
