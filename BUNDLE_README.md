# Atlas Scout MCP Bundle

This bundle contains the Atlas Scout Preview 28 native MCP server for one
operating-system and CPU target. The host starts it as:

```text
atlas-scout mcp
```

Atlas Scout indexes the active workspace locally and writes a disposable
SQLite index beneath `.atlas/scout/`. It does not execute repository code,
hooks, package scripts, builds, or tests.

The runtime is proprietary software. Installing or using it is subject to the
included `EULA.md` and `LICENSE`. Preview binaries for macOS and Windows are
not yet platform-signed; do not weaken operating-system or organization
security controls to run them.

Documentation: <https://atlasscout.dev/docs>

Privacy policy: <https://atlasscout.dev/legal/privacy>

Support: <support@atlasscout.dev>
