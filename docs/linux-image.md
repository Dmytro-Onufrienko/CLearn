# Linux VM image (level 8)

The level 8 runtime (`LinuxRuntime`, plan §2.4) boots nothing at run time: it restores a saved v86 state of
Alpine Linux i386 with `tcc`. This document covers how the image is built, published and pinned.

## Build

```sh
node scripts/build-linux-image.ts   # needs Docker; about 5 minutes on an Apple Silicon Mac (i386 emulation)
```

Steps:
1. `scripts/linux-image/Dockerfile`: Alpine 3.21.0 (pinned by digest), `linux-virt`, `musl-dev`, `tcc` built from a
   pinned commit, root autologin on `ttyS0`, initramfs with the 9p modules.
2. `docker export` → `scripts/linux-image/clean-rootfs.py` drops `/.dockerenv` (it makes OpenRC skip services) and
   replaces the build container's `/etc/hostname` and `/etc/hosts`.
3. v86's `fs2json.py` and `copy-to-sha256.py` (pinned commit, sha256-checked) produce `fs.json` and `flat/`
   (file contents named by hash, zstd); BIOS images come from the same v86 commit.
4. Cold boot in v86 (Node), `ip link set lo up`, drop caches, save the state (zstd).
5. Restore from the written files and run a check program: `fork` + pipe, TCP loopback client/server, `poll`.
6. Write `manifest.json` (versions, installed packages, sizes, timings), move to `public/rt/linux/<version>/`,
   archive to `.runtime-build/clearn-linux-<version>.tar` (without macOS AppleDouble files or extended attributes)
   and print its sha256.

The script exits without building when its version is the one pinned in `src/runtime/assets.ts`: a rebuild would
give different bytes under the same version. Only the v86 build that saved the state can restore it, so the `linux`
entry also pins `v86` (a test compares it with package.json): upgrading v86 means building and publishing a new image.

`<version>` is a hash of the build inputs, so a changed input never reuses a URL (browsers cache `/rt/` forever).

Reproducibility: inputs are pinned except Alpine package updates within the 3.21 stable branch (the installed
versions are recorded in `manifest.json`). A rebuild gives a functionally equal image that passes the same check, but
not the same bytes (the saved state holds RAM contents and timestamps). The published archive is therefore the
fixed artifact, pinned by sha256.

## Where the build gets it

Vercel builds have no Docker, and this repository is private (its release assets need a token). The archive is a
release asset of the **public** repository `Dmytro-Onufrienko/clearn-assets`, which holds only open-source software
(Alpine, Linux, tcc, v86, SeaBIOS) and no project code. `scripts/copy-runtime-assets.ts` downloads it when
`public/rt/linux/<version>/` is missing, checks the sha256 pinned in `src/runtime/assets.ts` and extracts it. A release that is not published yet (HTTP 404) is a warning: the site builds without the image, level 8 runs report that the runtime cannot load, and the Linux tests (Vitest and Playwright) are skipped. A wrong checksum or any other download failure stops the build.

## Publish a new version

1. Build (above); note the version and sha256 it prints.
2. In `clearn-assets`, create a release with the tag `linux-<version>` and attach the `.tar` (owner steps in
   Ukrainian: `docs/setup.md`, "Образ Linux").
3. Update the `linux` entry in `src/runtime/assets.ts` (version, URL, sha256) and commit.

Licenses and sources (also stated in the release description):
- Linux kernel, BusyBox and the other Alpine packages (GPL and others): unmodified Alpine 3.21 packages; sources are
  Alpine's `aports` (https://gitlab.alpinelinux.org/alpine/aports, branch 3.21-stable) at the versions in `manifest.json`.
- tcc (LGPL-2.1): built unmodified from https://repo.or.cz/tinycc.git at the commit in the Dockerfile.
- SeaBIOS and VGA BIOS (LGPL-3.0): unmodified files from https://github.com/copy/v86 at the commit in the build script
  (built from SeaBIOS, https://www.seabios.org).
- v86 (BSD-2-Clause) is an npm dependency, not part of the archive.

## Facts for the runtime (G2-11)

Probed on the restored state:
- Loopback is up; `timeout` ends a program with exit code 143; `ulimit -v` applies; `getrusage` reports peak RSS
  (792 KB for a small program). The guest has about 89 MiB, 78 MiB free.
- Files the host adds to the 9p filesystem appear in the VM, but overwriting an existing file from the host is not
  seen (the guest caches it: `cache=loose`). Use a new directory per run.
- The guest clock starts at the build time after a restore; set it if a task depends on the date.
- The shell may follow its prompt with a cursor position query (`ESC [6n`); output parsing must strip it.
- `restore_state` on a VM that is already running stalls the guest's timers for tens of seconds. The runtime
  (`src/runtime/linux/vm.ts`) therefore creates a new v86 instance from the in-memory state for every compile and
  run (about 90 ms), which also isolates runs from each other.
- busybox `time` exits with the signal number when the program is killed by a signal; its `-o` report says
  "terminated by signal N", which tells `exit(9)` from SIGKILL. `ulimit -f` counts 512-byte blocks.

## Current version

| | |
|---|---|
| version | `alpine3.21-46a3584ccfda` |
| kernel | 6.12.114-0-virt, 128 MiB RAM |
| v86 | 0.5.472 (commit cc37f35) |
| saved state | 49.9 MB raw, 14.2 MB zstd; saved with a warm page cache (tcc, musl, the level 8 headers, busybox) |
| root filesystem | 38.6 MB (zstd files, loaded lazily: only files the VM reads are fetched) |
| archive total | 53.1 MB |
| restore (Node, M-series Mac) | 119 ms; writing a program over the serial console + compile + run: 1.0 s |
