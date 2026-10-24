// Builds the level 8 Linux VM image (plan §2.4): Alpine i386 + tcc (scripts/linux-image/Dockerfile), converted to
// v86's 9p format, booted once in v86 to save a state, then restored and checked with a fork + pipe + TCP + poll
// program. Needs Docker. Run: `node scripts/build-linux-image.ts`.
//
// Output (git-ignored; the build works in .runtime-build/work-*):
//   public/rt/linux/<version>/   bios/, fs.json, flat/ (rootfs files by hash, zstd), state.bin.zst, manifest.json
//   .runtime-build/clearn-linux-<version>.tar   the same files as one archive, to publish (docs/linux-image.md)
// <version> is a hash of the inputs (Dockerfile, clean-rootfs.py, this script, v86 version), so changed inputs never reuse a URL.
// The saved state holds RAM contents and differs byte for byte between builds; the published archive is the
// fixed artifact, pinned by sha256 in src/runtime/assets.ts.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { zstdCompressSync, constants } from "node:zlib";
import { RUNTIME_ASSETS } from "../src/runtime/assets.ts";

const root = join(import.meta.dirname, "..");
const require = createRequire(join(root, "package.json"));
const v86Dir = dirname(dirname(require.resolve("v86")));
const v86Version: string = JSON.parse(readFileSync(join(v86Dir, "package.json"), "utf8")).version;
const { V86 } = (await import(join(v86Dir, "build", "libv86.mjs"))) as { V86: new (options: object) => Emulator };

type Emulator = {
  add_listener(event: string, listener: (value: never) => void): void;
  serial0_send(text: string): void;
  save_state(): Promise<ArrayBuffer>;
  destroy(): Promise<void> | void;
};

// v86 repository files at the commit matching the npm release: BIOS images and the 9p conversion tools.
const V86_COMMIT = "cc37f35c43bf14865d74ad76879ecf9410f69eb1";
const PINNED_FILES = {
  "bios/seabios.bin": "73e3f359102e3a9982c35fce98eb7cd08f18303ac7f1ba6ebfbe6cdc1c244d98",
  "bios/vgabios.bin": "a4bc0d80cc3ca028c73dafa8fee396b8d054ce87ebd8abfbd31b06b437607880",
  "tools/fs2json.py": "546b0ce7d0b172fa855587209318a8d473bce6de23fa327ceeb5b6c115fda23f",
  "tools/copy-to-sha256.py": "7bfb94736afbb9753b6deea922184eec2f9b205be0214bc5f9866cf990bfa77c",
};
const PYTHON_IMAGE = "docker.io/library/python:3.14-alpine@sha256:f6a589d43c42b9e7f7dc67a12d37132491f362859a5d750607710cc56da3bc72";
const MEMORY_BYTES = 128 << 20;
const CMDLINE = "rw root=host9p rootfstype=9p rootflags=trans=virtio,cache=loose modules=virtio_pci tsc=reliable console=ttyS0 init_on_free=on";
// ash may follow the prompt with a cursor position query (ESC [6n).
const PROMPT = /localhost:~# (\x1b\[6n)?$/;

// Level 8 needs these system calls; the restored VM must run them.
const CHECK_EXPECTED = "check: pipe 'pipe' tcp 'ping' poll 1";
/** Includes the headers level 8 programs use, so their pages are cached in the saved state; prints "warm 0". */
const WARM_PROGRAM = String.raw`#include <arpa/inet.h>
#include <assert.h>
#include <ctype.h>
#include <dirent.h>
#include <errno.h>
#include <fcntl.h>
#include <inttypes.h>
#include <limits.h>
#include <math.h>
#include <netinet/in.h>
#include <poll.h>
#include <pthread.h>
#include <sched.h>
#include <signal.h>
#include <stdarg.h>
#include <stdbool.h>
#include <stddef.h>
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/prctl.h>
#include <sys/socket.h>
#include <sys/stat.h>
#include <sys/sysinfo.h>
#include <sys/time.h>
#include <sys/types.h>
#include <sys/utsname.h>
#include <sys/wait.h>
#include <time.h>
#include <unistd.h>
int main(void) {
    char buf[32];
    snprintf(buf, sizeof buf, "%d", (int)sqrt(0.0));
    fputs("warm ", stdout);
    puts(buf);
    return 0;
}`;

const CHECK_PROGRAM = String.raw`#include <stdio.h>
#include <string.h>
#include <unistd.h>
#include <poll.h>
#include <sys/socket.h>
#include <sys/wait.h>
#include <netinet/in.h>
#include <arpa/inet.h>
int main(void) {
  int fds[2]; char p[8] = {0}; pipe(fds);
  if (fork() == 0) { write(fds[1], "pipe", 4); _exit(0); }
  read(fds[0], p, 4); wait(0);
  int s = socket(AF_INET, SOCK_STREAM, 0), one = 1; setsockopt(s, SOL_SOCKET, SO_REUSEADDR, &one, sizeof one);
  struct sockaddr_in a = {0}; a.sin_family = AF_INET; a.sin_port = htons(9000); a.sin_addr.s_addr = htonl(INADDR_LOOPBACK);
  if (bind(s, (struct sockaddr *)&a, sizeof a) || listen(s, 1)) { perror("bind/listen"); return 1; }
  if (fork() == 0) { int c = socket(AF_INET, SOCK_STREAM, 0); connect(c, (struct sockaddr *)&a, sizeof a); write(c, "ping", 4); close(c); _exit(0); }
  struct pollfd pf = { s, POLLIN, 0 }; int ready = poll(&pf, 1, 5000);
  int c = accept(s, 0, 0); char b[8] = {0}; read(c, b, 4); wait(0);
  printf("check: pipe '%s' tcp '%s' poll %d\n", p, b, ready); return 0; }`;

const sha256 = (data: Uint8Array | string) => createHash("sha256").update(data).digest("hex");
const run = (command: string, args: string[], env: Record<string, string> = {}) =>
  execFileSync(command, args, { stdio: ["ignore", "pipe", "inherit"], maxBuffer: 1 << 30, env: { ...process.env, ...env } }).toString();

const dockerfile = join(import.meta.dirname, "linux-image", "Dockerfile");
const inputs = [dockerfile, join(import.meta.dirname, "linux-image", "clean-rootfs.py"), import.meta.filename].map((f) => readFileSync(f, "utf8"));
const version = `alpine3.21-${sha256(inputs.join("\0") + v86Version).slice(0, 12)}`;
const target = join(root, "public", "rt", "linux", version);
const archive = join(root, ".runtime-build", `clearn-linux-${version}.tar`);
// A rebuild of the same inputs would publish different bytes under the same version: the pinned archive is the image.
if (RUNTIME_ASSETS.linux.version === version) {
  console.log(`linux image ${version} is already published and pinned in src/runtime/assets.ts; pnpm dev / build download it`);
  process.exit(0);
}
if (existsSync(target) && existsSync(archive)) {
  console.log(`linux image ${version} already built:\n  ${archive}\n  sha256 ${sha256(readFileSync(archive))}`);
  process.exit(0);
}

// Inside the project, so the final rename into public/ stays on one filesystem.
mkdirSync(join(root, ".runtime-build"), { recursive: true });
const work = mkdtempSync(join(root, ".runtime-build", "work-"));
const out = join(work, "out");
mkdirSync(join(out, "bios"), { recursive: true });
mkdirSync(join(out, "flat"));
mkdirSync(join(work, "tools"));
try {
  console.log(`building ${version} in ${work}`);
  for (const [path, hash] of Object.entries(PINNED_FILES)) {
    const response = await fetch(`https://raw.githubusercontent.com/copy/v86/${V86_COMMIT}/${path}`);
    const data = new Uint8Array(await response.arrayBuffer());
    if (!response.ok || sha256(data) !== hash) throw new Error(`${path}: download failed or sha256 mismatch`);
    writeFileSync(join(path.startsWith("bios/") ? out : work, path), data);
  }

  const image = `clearn-linux:${version}`;
  run("docker", ["build", "--platform", "linux/386", "--tag", image, dirname(dockerfile)]);
  const container = run("docker", ["create", "--platform", "linux/386", image]).trim();
  try {
    run("docker", ["export", container, "--output", join(work, "rootfs.tar")]);
  } finally {
    run("docker", ["rm", container]);
  }
  const packages = run("docker", ["run", "--rm", "--platform", "linux/386", image, "cat", "/etc/clearn-packages.txt"]).trim().split("\n");
  const kernel = run("docker", ["run", "--rm", "--platform", "linux/386", image, "cat", "/usr/share/kernel/virt/kernel.release"]).trim();

  // v86's own converters: fs.json describes the tree, flat/ holds file contents named by hash (zstd).
  const python = ["run", "--rm", "--volume", `${work}:/w`, "--volume", `${join(import.meta.dirname, "linux-image")}:/s:ro`, PYTHON_IMAGE, "sh", "-c"];
  run("docker", [
    ...python,
    "python /s/clean-rootfs.py /w/rootfs.tar /w/clean.tar && python /w/tools/fs2json.py --zstd --out /w/out/fs.json /w/clean.tar && python /w/tools/copy-to-sha256.py --zstd /w/clean.tar /w/out/flat",
  ]);

  const options = {
    wasm_path: join(v86Dir, "build", "v86.wasm"),
    bios: { url: join(out, "bios", "seabios.bin") },
    vga_bios: { url: join(out, "bios", "vgabios.bin") },
    memory_size: MEMORY_BYTES,
    vga_memory_size: 2 << 20,
    autostart: true,
    bzimage_initrd_from_filesystem: true,
    cmdline: CMDLINE,
    filesystem: { baseurl: join(out, "flat"), basefs: join(out, "fs.json") },
  };

  // Cold boot (about 30 s), prepare the shell, warm the page cache, save the state. The warm-up goes through the
  // runtime's own compile and run steps (src/runtime/linux/vm.ts) with the headers level 8 uses, so tcc, musl, the
  // headers and busybox start in guest memory (compile + run in Node: 1.1 s → 1.0 s; v86 still loads each file the
  // guest opens, about 50 per compile + run).
  const booted = await vm(options);
  await booted.command("ip link set lo up", 60_000);
  await booted.command(`mkdir -p /w && cat > /w/main.c <<'XEOF'\n${WARM_PROGRAM}\nXEOF\ntrue`, 60_000);
  await booted.command("cd /w && tcc -Wall -std=c11 -o .clearn-program main.c -lm > .clearn-log 2>&1; echo $? > .clearn-rc", 120_000);
  await booted.command("cd /w && cp .clearn-program program && chmod +x program && (ulimit -f 2049 -v 65536; time -o .clearn-time -f '%M %e' timeout -s KILL 10.000 setsid ./program < /dev/null > stdout 2> stderr; echo $? > .clearn-rc)", 60_000);
  const warm = await booted.command("cat /w/stdout /w/.clearn-rc; cd / && rm -rf /w; sync", 60_000);
  if (!warm.includes("warm 0")) throw new Error(`warm-up program failed:\n${warm}`);
  await new Promise((resolve) => setTimeout(resolve, 2000));
  const state = new Uint8Array(await booted.emulator.save_state());
  await booted.emulator.destroy();
  writeFileSync(join(out, "state.bin.zst"), zstdCompressSync(state, { params: { [constants.ZSTD_c_compressionLevel]: 19 } }));

  // Restore from the saved files exactly as the runtime will, and check level 8 system calls.
  const started = performance.now();
  const restored = await vm({ ...options, initial_state: { url: join(out, "state.bin.zst") } }, false);
  const restoreMs = performance.now() - started;
  const checkStarted = performance.now();
  const output = await restored.command(`cat > /root/check.c <<'XEOF'\n${CHECK_PROGRAM}\nXEOF\ntcc -o /root/check /root/check.c && /root/check`, 60_000);
  const checkMs = performance.now() - checkStarted;
  await restored.emulator.destroy();
  if (!output.includes(CHECK_EXPECTED)) throw new Error(`check program failed:\n${output}`);

  const size = (path: string): number => (statSync(path).isDirectory() ? readdirSync(path).reduce((sum, f) => sum + size(join(path, f)), 0) : statSync(path).size);
  const manifest = {
    version,
    built: new Date().toISOString(),
    v86: { version: v86Version, commit: V86_COMMIT },
    kernel,
    memoryBytes: MEMORY_BYTES,
    cmdline: CMDLINE,
    packages,
    bytes: { stateRaw: state.length, state: size(join(out, "state.bin.zst")), fsJson: size(join(out, "fs.json")), flat: size(join(out, "flat")), total: size(out) },
    check: { restoreMs: Math.round(restoreMs), compileAndRunMs: Math.round(checkMs) },
  };
  writeFileSync(join(out, "manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);

  mkdirSync(dirname(archive), { recursive: true });
  // macOS tar would add AppleDouble `._*` files and extended attributes; GNU tar would extract them as files.
  run("tar", ["--no-xattrs", "-cf", archive, "-C", out, "."], { COPYFILE_DISABLE: "1" });
  mkdirSync(dirname(target), { recursive: true });
  rmSync(target, { recursive: true, force: true });
  renameSync(out, target);
  console.log(JSON.stringify({ ...manifest, packages: `${packages.length} entries` }, null, 2));
  console.log(`\narchive ${archive}\nsha256  ${sha256(readFileSync(archive))}`);
} finally {
  rmSync(work, { recursive: true, force: true });
}

/** Starts v86 and waits for the root prompt (cold boot) or for the restored state; `command` runs one shell line. */
async function vm(options: object, cold = true) {
  const emulator = new V86(options);
  let output = "";
  emulator.add_listener("serial0-output-byte", (byte: number) => (output += String.fromCharCode(byte)));
  await new Promise<void>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(`VM did not start:\n${output.slice(-2000)}`)), 300_000);
    const ready = () => (clearTimeout(timer), resolve());
    if (!cold) return emulator.add_listener("emulator-ready", ready);
    const poll = setInterval(() => PROMPT.test(output) && (clearInterval(poll), ready()), 100);
  });
  return {
    emulator,
    /** Runs a shell command and returns what it printed (the marker is split so the echoed line never matches). */
    async command(line: string, timeoutMs: number): Promise<string> {
      const marker = "__CLEARN_DONE__";
      const from = output.length;
      emulator.serial0_send(`${line}; echo ${marker.slice(0, 8)}""${marker.slice(8)}\n`);
      const deadline = Date.now() + timeoutMs;
      while (!output.slice(from).includes(`${marker}\r\n`)) {
        if (Date.now() > deadline) throw new Error(`command timed out: ${line}\n${output.slice(from)}`);
        await new Promise((resolve) => setTimeout(resolve, 50));
      }
      return output.slice(from);
    },
  };
}
