# Bit Lantern universal MCP bundle

This bundle provides the verified Preview 32 native runtime for macOS ARM64,
Linux x86-64, and Windows x86-64. It requires Node.js 18 or newer and a writable
temporary directory. Linux ARM64 is available as a target-specific MCPB.

At startup the launcher decompresses the selected executable, verifies its exact
native SHA-256 and byte length, and starts it from a private temporary directory.
It removes that directory when the native process exits. No network download is
needed at startup. Native executable bytes are unchanged from the signed release.

Bit Lantern indexes the selected workspace locally in `.bitlantern/index/`.
It does not run repository hooks, package scripts, builds, or tests.

The runtime is proprietary and governed by the included EULA and LICENSE.
macOS and Windows preview binaries are not platform-signed; do not weaken OS
or organization security controls to run them.

Documentation: <https://bit-lantern.dev/docs>
