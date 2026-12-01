# Bit Lantern MCP Bundle

This bundle contains the Bit Lantern Preview 32 native MCP server for one
operating-system and CPU target. The host starts it as:

```text
bitlantern mcp
```

Bit Lantern indexes the active workspace locally and writes a disposable
SQLite index beneath `.bitlantern/index/`. It does not execute repository code,
hooks, package scripts, builds, or tests.

The runtime is proprietary software. Installing or using it is subject to the
included `EULA.md` and `LICENSE`. Preview binaries for macOS and Windows are
not yet platform-signed; do not weaken operating-system or organization
security controls to run them.

Documentation: <https://bit-lantern.dev/docs>

Privacy policy: <https://bit-lantern.dev/legal/privacy>

Support: <support@zaguanai.com>
