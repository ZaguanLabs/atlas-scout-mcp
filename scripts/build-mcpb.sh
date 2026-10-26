#!/usr/bin/env bash
set -euo pipefail

repo_root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
lock_file="${repo_root}/release-lock.json"
dist_dir="${repo_root}/dist"
downloads_dir="${dist_dir}/downloads"
staging_dir="${dist_dir}/staging"
packages_dir="${dist_dir}/packages"

for command_name in curl jq npx sha256sum stat tar unzip; do
  command -v "${command_name}" >/dev/null || {
    echo "missing required command: ${command_name}" >&2
    exit 1
  }
done

version="$(jq -er '.version' "${lock_file}")"
mcpb_cli_version="$(jq -er '.mcpbCliVersion' "${lock_file}")"
manifest_url="$(jq -er '.releaseManifest.url' "${lock_file}")"
manifest_sha256="$(jq -er '.releaseManifest.sha256' "${lock_file}")"

rm -rf "${dist_dir}"
mkdir -p "${downloads_dir}" "${staging_dir}" "${packages_dir}"

curl --fail --location --retry 3 --output "${downloads_dir}/release.json" "${manifest_url}"
printf '%s  %s\n' "${manifest_sha256}" "${downloads_dir}/release.json" | sha256sum --check --status
jq -e --arg version "${version}" '.version == $version' "${downloads_dir}/release.json" >/dev/null

while IFS= read -r artifact; do
  target="$(jq -er '.target' <<<"${artifact}")"
  platform="$(jq -er '.platform' <<<"${artifact}")"
  filename="$(jq -er '.filename' <<<"${artifact}")"
  expected_bytes="$(jq -er '.bytes' <<<"${artifact}")"
  expected_sha256="$(jq -er '.sha256' <<<"${artifact}")"
  binary="$(jq -er '.binary' <<<"${artifact}")"
  archive="${downloads_dir}/${filename}"
  source_root="${downloads_dir}/bitlantern-${version}-${target}"
  stage="${staging_dir}/${target}"
  output="${packages_dir}/bitlantern-mcp-${version}-${target}.mcpb"
  source_url="https://download.atlasscout.dev/bitlantern/preview/${version}/${filename}"

  jq -e \
    --arg target "${target}" \
    --arg filename "${filename}" \
    --arg sha256 "${expected_sha256}" \
    'any(.artifacts[]; .target == $target and .filename == $filename and .sha256 == $sha256)' \
    "${downloads_dir}/release.json" >/dev/null

  curl --fail --location --retry 3 --output "${archive}" "${source_url}"
  test "$(stat --format='%s' "${archive}")" = "${expected_bytes}"
  printf '%s  %s\n' "${expected_sha256}" "${archive}" | sha256sum --check --status

  mkdir -p "${stage}/server"
  case "${filename}" in
    *.tar.gz) tar -xzf "${archive}" -C "${downloads_dir}" ;;
    *.zip) unzip -q "${archive}" -d "${downloads_dir}" ;;
    *) echo "unsupported source archive: ${filename}" >&2; exit 1 ;;
  esac

  install -m 0755 "${source_root}/${binary}" "${stage}/server/${binary}"
  for legal_file in EULA.md LICENSE PRIVACY.md REFUND_POLICY.md THIRD_PARTY_NOTICES.md; do
    install -m 0644 "${source_root}/${legal_file}" "${stage}/${legal_file}"
  done
  install -m 0644 "${repo_root}/BUNDLE_README.md" "${stage}/README.md"
  install -m 0644 "${repo_root}/NOTICE" "${stage}/NOTICE"

  entry_point="server/${binary}"
  command_path="\${__dirname}/${entry_point}"
  jq \
    --arg platform "${platform}" \
    --arg entry_point "${entry_point}" \
    --arg command_path "${command_path}" \
    '.server.entry_point = $entry_point
     | .server.mcp_config.command = $command_path
     | .compatibility.platforms = [$platform]' \
    "${repo_root}/manifest.template.json" > "${stage}/manifest.json"

  npx --yes "@anthropic-ai/mcpb@${mcpb_cli_version}" validate "${stage}/manifest.json"
  npx --yes "@anthropic-ai/mcpb@${mcpb_cli_version}" pack "${stage}" "${output}"
done < <(jq -c '.artifacts[]' "${lock_file}")

(
  cd "${packages_dir}"
  sha256sum -- *.mcpb > SHA256SUMS
)

echo "Built MCPB packages in ${packages_dir}"
