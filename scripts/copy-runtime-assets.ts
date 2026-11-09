// Puts pinned runtime assets into public/rt/<name>/<version>/ (see src/runtime/assets.ts): copies packages from
// node_modules, downloads archives and checks their sha256. Runs before `next dev` and `next build`; does nothing
// when the versioned folder already exists.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, relative } from "node:path";
import { RUNTIME_ASSETS } from "../src/runtime/assets.ts";

const root = join(import.meta.dirname, "..");
const out = join(root, "public", "rt");
const require = createRequire(join(root, "package.json"));

// Note: require.resolve needs a CommonJS-resolvable entry ("require"/"default" export or "main").
// A future package with only an "import" export or no JS entry needs a different lookup.
function packageRoot(name: string): string {
  // Packages may block "./package.json" in "exports"; resolve the main entry and walk up instead.
  let dir = dirname(require.resolve(name));
  while (!existsSync(join(dir, "package.json")) || JSON.parse(readFileSync(join(dir, "package.json"), "utf8")).name !== name) {
    const parent = dirname(dir);
    if (parent === dir) throw new Error(`package.json of ${name} not found`);
    dir = parent;
  }
  return dir;
}

mkdirSync(out, { recursive: true });

/** Whether a package file (path relative to the package's `dir`, "/"-separated) is never loaded by the site. */
function excluded(asset: (typeof RUNTIME_ASSETS)[keyof typeof RUNTIME_ASSETS], path: string): boolean {
  const patterns: readonly RegExp[] = "exclude" in asset ? asset.exclude : [];
  const file = path.split("\\").join("/");
  return file !== "" && patterns.some((p) => p.test(file));
}

/** Removes excluded files from a folder copied before the exclusion list changed (the version folder is kept). */
function prune(asset: (typeof RUNTIME_ASSETS)[keyof typeof RUNTIME_ASSETS], dir: string, prefix = "") {
  for (const entry of readdirSync(join(dir, prefix), { withFileTypes: true })) {
    const path = `${prefix}${entry.name}`;
    if (excluded(asset, path)) rmSync(join(dir, path), { recursive: true, force: true });
    else if (entry.isDirectory()) prune(asset, dir, `${path}/`);
  }
}

/**
 * Fills `temp` with the asset's files. Returns false when an archive is not published (HTTP 404): the site still
 * builds and that runtime reports that it cannot load; a wrong checksum or any other failure stops the build.
 */
async function fetchAsset(asset: (typeof RUNTIME_ASSETS)[keyof typeof RUNTIME_ASSETS], temp: string): Promise<boolean> {
  if ("package" in asset) {
    const pkgDir = packageRoot(asset.package);
    // Build metadata ("0.5.472+gcc37f35") is not part of the version (semver).
    const installed = JSON.parse(readFileSync(join(pkgDir, "package.json"), "utf8")).version.split("+")[0];
    if (installed !== asset.version) {
      throw new Error(`${asset.package}: installed ${installed}, src/runtime/assets.ts pins ${asset.version}`);
    }
    const source = join(pkgDir, asset.dir);
    cpSync(source, temp, { recursive: true, filter: (path) => !excluded(asset, relative(source, path)) });
    return true;
  }
  if ("bundle" in asset) {
    // Many small files would mean many requests in the compile worker: one JSON file instead.
    const files: Record<string, { text: string } | { base64: string }> = {};
    const walk = (dir: string, prefix: string) => {
      for (const name of readdirSync(dir, { withFileTypes: true })) {
        if (name.name.startsWith(".")) continue;
        const path = join(dir, name.name);
        if (name.isDirectory()) walk(path, `${prefix}${name.name}/`);
        else if (/\.(h|c|ld|md|txt)$/.test(name.name)) files[`${prefix}${name.name}`] = { text: readFileSync(path, "utf8") };
        else files[`${prefix}${name.name}`] = { base64: readFileSync(path).toString("base64") };
      }
    };
    for (const [name, dir] of Object.entries(asset.bundle)) walk(join(root, dir), `${name}/`);
    mkdirSync(temp);
    writeFileSync(join(temp, "bundle.json"), JSON.stringify(files));
    return true;
  }
  const response = await fetch(asset.archive);
  if (response.status === 404) return false;
  if (!response.ok) throw new Error(`${asset.archive}: HTTP ${response.status} (published? see docs/linux-image.md)`);
  const data = new Uint8Array(await response.arrayBuffer());
  const hash = createHash("sha256").update(data).digest("hex");
  if (hash !== asset.sha256) throw new Error(`${asset.archive}: sha256 ${hash}, src/runtime/assets.ts pins ${asset.sha256}`);
  mkdirSync(temp);
  writeFileSync(`${temp}.tar`, data);
  try {
    execFileSync("tar", ["-xf", `${temp}.tar`, "-C", temp]);
  } finally {
    rmSync(`${temp}.tar`, { force: true });
  }
  return true;
}

for (const [name, asset] of Object.entries(RUNTIME_ASSETS)) {
  // Copy into a private temp folder, then rename into place: the target either exists complete or not at all,
  // even if the process dies midway or `dev` and `build` run at the same time.
  const target = join(out, name, asset.version);
  if (!existsSync(target)) {
    const temp = join(out, `.tmp-${name}-${process.pid}`);
    rmSync(temp, { recursive: true, force: true });
    let fetched: boolean;
    try {
      fetched = await fetchAsset(asset, temp);
    } catch (error) {
      rmSync(temp, { recursive: true, force: true });
      throw error;
    }
    if (!fetched) {
      console.warn(`runtime assets: WARNING ${name} ${asset.version} is not published yet (HTTP 404); the site builds without it (docs/setup.md, "Образ Linux")`);
      continue;
    }
    mkdirSync(dirname(target), { recursive: true });
    try {
      renameSync(temp, target);
      console.log(`runtime assets: ${name} ${asset.version} copied`);
    } catch (error) {
      rmSync(temp, { recursive: true, force: true });
      if (!existsSync(target)) throw error; // another process finished the same copy first
    }
  }

  if (existsSync(target)) prune(asset, target);

  // Old versions are never referenced again.
  for (const version of readdirSync(join(out, name))) {
    if (version !== asset.version) rmSync(join(out, name, version), { recursive: true, force: true });
  }
}

function isRunning(pid: number): boolean {
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
}

// Runtimes removed from the registry, and temp folders left by a run that was killed
// (a temp folder of a process that is still running belongs to a concurrent copy).
for (const entry of readdirSync(out)) {
  if (entry in RUNTIME_ASSETS) continue;
  const pid = /^\.tmp-.+-(\d+)(\.tar)?$/.exec(entry)?.[1];
  if (pid && isRunning(Number(pid))) continue;
  rmSync(join(out, entry), { recursive: true, force: true });
}
