# Publishing to the official MCP Registry

Atlas Scout uses GitHub OIDC from this public `ZaguanLabs` repository to prove
ownership of the `io.github.ZaguanLabs/*` Registry namespace. The workflow has
no long-lived publishing secret and receives only `contents: read` and
`id-token: write` permissions.

Interactive GitHub OAuth is not used for organization publication because it
requires the operator's organization membership to be publicly visible. OIDC
proves the organization identity from the repository workflow instead.

## First publication of a runtime version

1. Build and validate all target-specific MCPB assets.
2. Record their exact SHA-256 digests in `server.json` and release evidence.
3. Commit the metadata, create a signed version tag, and push both commit and tag.
4. Create the matching public GitHub prerelease and upload the exact MCPB files.
5. Confirm every GitHub asset digest and download every public release URL back
   to its expected SHA-256.
6. Run the `Publish to MCP Registry` workflow manually from `main` only after
   step 5 passes.
7. Query the Registry API for the exact server name and version.

Registry versions are immutable. Metadata corrections require a new unique
server version, and the preview Registry currently offers no ordinary
unpublish operation. Complete package-access and digest checks before running
the publication job. The workflow deliberately has no tag trigger: GitHub emits
the tag event before separately uploaded release assets are necessarily public,
so an automatic publication can race package availability.

## Publisher lock

The workflow downloads `mcp-publisher` `1.8.0` from the official Registry
release and verifies SHA-256
`1370446bbe74d562608e8005a6ccce02d146a661fbd78674e11cc70b9618d6cf`
before execution. Update both values together after independently inspecting a
new official release.
