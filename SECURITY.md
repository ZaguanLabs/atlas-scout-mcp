# Security

Report Atlas Scout or packaging vulnerabilities privately to
<support@atlasscout.dev>. Do not include proprietary source code, credentials,
license tokens, or private repository details in a public issue.

Every MCPB release asset has an immutable SHA-256 digest in `server.json`.
The packaging script also verifies each source archive against Atlas Scout's
signed public Preview 25 release manifest before extracting it.
