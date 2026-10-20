/**
 * Runtime assets served from this site under /rt/<name>/<version>/ (copied there by
 * scripts/copy-runtime-assets.ts). The version is part of the URL, so files are cached forever.
 * Each entry's version must equal the exact version pinned in package.json; the copy script fails otherwise.
 * Further runtimes (ARM compiler, Linux VM) are added by the tasks that introduce them.
 * This file is also run by plain Node (type stripping): no `@/` imports, enums or other non-erasable syntax.
 */
export const RUNTIME_ASSETS = {
  clang: { package: "@yowasp/clang", version: "22.0.0-git20542-10", dir: "gen" },
} as const;

export type RuntimeAssetName = keyof typeof RUNTIME_ASSETS;

/** Base URL of a runtime's files, e.g. "/rt/clang/22.0.0-git20542-10/". */
export function runtimeAssetUrl(name: RuntimeAssetName): string {
  return `/rt/${name}/${RUNTIME_ASSETS[name].version}/`;
}
