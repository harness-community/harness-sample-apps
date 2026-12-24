// Formats a build label such as "v1.2.3+abc1234".
export function versionLabel(version, shortSha) {
  if (!/^\d+\.\d+\.\d+$/.test(version)) {
    throw new Error(`invalid version: ${version}`);
  }
  return shortSha ? `v${version}+${shortSha.slice(0, 7)}` : `v${version}`;
}
