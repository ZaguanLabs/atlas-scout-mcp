#!/usr/bin/env bash
set -euo pipefail

repo_root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
lock_file="${repo_root}/release-lock.json"
version="$(jq -er '.version' "${lock_file}")"
mcpb_cli_version="$(jq -er '.mcpbCliVersion' "${lock_file}")"
stage="${repo_root}/dist/smithery/staging"
output="${repo_root}/dist/smithery/atlas-scout-mcp-${version}-universal.mcpb"

"${repo_root}/scripts/build-mcpb.sh"

rm -rf "${repo_root}/dist/smithery"
mkdir -p "${stage}/server/bin"

for target in \
  aarch64-apple-darwin \
  x86_64-unknown-linux-gnu \
  x86_64-pc-windows-msvc; do
  mkdir -p "${stage}/server/bin/${target}"
  cp -a \
    "${repo_root}/dist/staging/${target}/server/." \
    "${stage}/server/bin/${target}/"
done

install -m 0755 "${repo_root}/smithery/launcher.cjs" "${stage}/server/launcher.cjs"

legal_source="${repo_root}/dist/staging/x86_64-unknown-linux-gnu"
for bundled_file in \
  EULA.md \
  LICENSE \
  NOTICE \
  PRIVACY.md \
  README.md \
  REFUND_POLICY.md \
  THIRD_PARTY_NOTICES.md; do
  install -m 0644 "${legal_source}/${bundled_file}" "${stage}/${bundled_file}"
done

launcher_path='${__dirname}/server/launcher.cjs'
jq \
  --arg launcher_path "${launcher_path}" \
  '.server.type = "node"
   | .server.entry_point = "server/launcher.cjs"
   | .server.mcp_config.command = "node"
   | .server.mcp_config.args = [$launcher_path, "mcp"]
   | del(.tools)
   | .tools_generated = false
   | .long_description += " The Smithery artifact supports macOS on ARM64 and Linux or Windows on x86-64. Linux ARM64 users should install a target-specific MCPB release from the official MCP Registry."
   | .compatibility.platforms = ["darwin", "linux", "win32"]
   | .compatibility.runtimes = {"node": ">=18.0.0"}' \
  "${repo_root}/manifest.template.json" > "${stage}/manifest.json"

npx --yes "@anthropic-ai/mcpb@${mcpb_cli_version}" validate "${stage}/manifest.json"
npx --yes "@anthropic-ai/mcpb@${mcpb_cli_version}" pack "${stage}" "${output}"
sha256sum "${output}" > "${output}.sha256"

echo "Built Smithery MCPB package at ${output}"
