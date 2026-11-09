/**
 * Runtime assets served from this site under /rt/<name>/<version>/ (put there by scripts/copy-runtime-assets.ts).
 * The version is part of the URL, so files are cached forever. Two kinds:
 * - `package`: copied from node_modules; `version` must equal the exact version pinned in package.json. `exclude`
 *   lists paths (relative to `dir`) never loaded by the site; they are left out of every deployment.
 * - `bundle`: folders of this repo (vendor/) packed into one `bundle.json` ({ path: text or base64 }); `version`
 *   names the vendored versions and changes whenever their files change.
 * - `archive`: a tar built by a script in this repo (e.g. scripts/build-linux-image.ts), published as a release
 *   asset of the public repo clearn-assets, downloaded at build and checked against `sha256` (docs/linux-image.md).
 * Further runtimes (ARM compiler) are added by the tasks that introduce them.
 * This file is also run by plain Node (type stripping): no `@/` imports, enums or other non-erasable syntax.
 */
export const RUNTIME_ASSETS = {
  clang: { package: "@yowasp/clang", version: "22.0.0-git20542-10", dir: "gen" },
  // Only libv86.mjs and v86.wasm are loaded (src/runtime/linux/): no debug builds, no CommonJS build, no fallback.
  v86: { package: "v86", version: "0.5.472", dir: "build", exclude: [/debug/, /^libv86\.js$/, /^v86-fallback\.wasm$/] },
  // The editor shows C and C++ only: no TypeScript/CSS/HTML/JSON language services and workers (about 20 MB),
  // no translated UI messages (Monaco's own UI stays English; the editor's texts come from src/i18n).
  monaco: {
    package: "monaco-editor",
    version: "0.57.0",
    dir: "min",
    exclude: [/^vs\/language\//, /^vs\/nls\//, /^vs\/(assets\/)?(css|html|json|ts)\.worker-/, /^vs\/(css|html|json|ts)Mode-/],
  },
  armcc: { package: "microbit-clang-wasm", version: "21.11.0-alpha.3", dir: "gen" },
  "arm-sysroot": { version: "atfe21.1.1-cmsisf0-2.3.8-ll1.7.9-3", bundle: { sysroot: "vendor/arm-sysroot-v6m", stm32: "vendor/stm32" } },
  linux: {
    version: "alpine3.21-46a3584ccfda",
    /** Only the v86 build that saved the state can restore it: upgrading v86 needs a new image. */
    v86: "0.5.472",
    archive: "https://github.com/Dmytro-Onufrienko/clearn-assets/releases/download/linux-alpine3.21-46a3584ccfda/clearn-linux-alpine3.21-46a3584ccfda.tar",
    sha256: "d7947ae078ce1607b650fcb75970e8563fdf3a99981b2b703d23a65481ff53cf",
  },
} as const;

export type RuntimeAssetName = keyof typeof RUNTIME_ASSETS;

/** Base URL of a runtime's files, e.g. "/rt/clang/22.0.0-git20542-10/". */
export function runtimeAssetUrl(name: RuntimeAssetName): string {
  return `/rt/${name}/${RUNTIME_ASSETS[name].version}/`;
}
