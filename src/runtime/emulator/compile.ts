/**
 * C for the emulated STM32F072 (levels 6–7): clang + LLD with the ARM backend (`microbit-clang-wasm`), picolibc for
 * Cortex-M0 and the CMSIS / LL headers (vendor/, served as one bundle). The program is the user's files plus the
 * board support (bsp.ts) unless they bring their own `startup.c` / `link.ld`; ST's LL driver sources are compiled
 * once per toolchain and linked with --gc-sections, so only what the program uses ends up in flash.
 */
import { C_STANDARDS, validateSourceFiles, type CompileRequest, type CompileResult, type Diagnostic } from "../types.ts";
import { cleanLog, parseDiagnostics } from "../wasm/diagnostics.ts";
import type { Toolchain, Tree } from "../wasm/compile.ts";
import { toTree } from "../wasm/compile.ts";
import { LINK_LD, STARTUP_C } from "./bsp.ts";

/** vendor/ bundle (copy-runtime-assets.ts): "sysroot/…", "stm32/…" → file contents. */
export type Sysroot = Record<string, string | Uint8Array>;

const TARGET = ["--target=thumbv6m-none-eabi", "-mcpu=cortex-m0", "-mthumb", "-mfloat-abi=soft", "--sysroot=sysroot", "-isystem", "stm32/include", "-DSTM32F072xB", "-DUSE_FULL_LL_DRIVER"];
const LINK = ["-nostdlib", "-Wl,--gc-sections", "-Wl,-T,link.ld", "-lc", "-lm", "-lclang_rt.builtins"];
const ELF = "firmware.elf";

const llObjects = new WeakMap<Toolchain, Promise<Tree>>();

/** ST's LL sources compiled once (-Os, separate sections) and reused by every link. */
function llDrivers(toolchain: Toolchain, sysroot: Sysroot): Promise<Tree> {
  let objects = llObjects.get(toolchain);
  if (!objects) {
    objects = (async () => {
      const sources = Object.keys(sysroot).filter((p) => p.startsWith("stm32/ll-src/") && p.endsWith(".c"));
      const out = await toolchain.clang([...TARGET, "-Os", "-std=c11", "-w", "-ffunction-sections", "-fdata-sections", "-c", ...sources], toTree(Object.entries(sysroot).map(([path, content]) => ({ path, content }))));
      return Object.fromEntries(Object.entries(out ?? {}).filter(([name]) => name.endsWith(".o")));
    })();
    llObjects.set(toolchain, objects);
    objects.catch(() => llObjects.delete(toolchain));
  }
  return objects;
}

const failure = (message: string): CompileResult => ({ ok: false, diagnostics: [{ severity: "error", message }], log: message });

export async function compileArm(toolchain: Toolchain, sysroot: Sysroot, request: CompileRequest): Promise<CompileResult> {
  const problem = validateSourceFiles(request.files);
  if (problem) return failure(problem);
  if (request.language !== "c") return failure("the microcontroller levels use C");
  if (!(C_STANDARDS as readonly string[]).includes(request.std)) return failure(`unsupported language standard: ${request.std}`);
  const own = new Set(request.files.map((f) => f.path));
  const files = [
    ...request.files,
    ...(own.has("startup.c") ? [] : [{ path: "startup.c", content: STARTUP_C }]),
    ...(own.has("link.ld") ? [] : [{ path: "link.ld", content: LINK_LD }]),
  ];
  const sources = files.map((f) => f.path).filter((p) => p.endsWith(".c") || p.endsWith(".s"));
  const ll = await llDrivers(toolchain, sysroot);
  const tree = toTree([...files, ...Object.entries(sysroot).map(([path, content]) => ({ path, content })), ...Object.entries(ll).map(([path, content]) => ({ path: `ll/${path}`, content: content as Uint8Array }))]);
  const args = [
    ...TARGET,
    `-std=${request.std}`,
    `-${request.optimization}`,
    "-g",
    "-fno-color-diagnostics",
    "-Wall",
    "-Wextra",
    ...(request.std.startsWith("gnu") ? [] : ["-Wpedantic"]),
    "-ffunction-sections",
    "-fdata-sections",
    ...sources,
    ...Object.keys(ll).map((o) => `ll/${o}`),
    ...LINK,
    "-o",
    ELF,
  ];
  const chunks: string[] = [];
  const decoder = new TextDecoder();
  const capture = (bytes: Uint8Array | null) => void (bytes && chunks.push(decoder.decode(bytes, { stream: true })));
  let out: Tree | undefined;
  try {
    out = await toolchain.clang(args, tree, { stdout: capture, stderr: capture });
  } catch (error) {
    const log = chunks.join("");
    if (error instanceof Error && typeof (error as { code?: unknown }).code === "number") return { ok: false, diagnostics: parseDiagnostics(log), log: cleanLog(log) };
    throw error;
  }
  const log = cleanLog(chunks.join(""));
  const elf = out?.[ELF];
  if (!(elf instanceof Uint8Array)) return failure(`the linker produced no ${ELF}`);
  const diagnostics: Diagnostic[] = parseDiagnostics(log);
  return { ok: true, artifact: { kind: "emulator", data: elf }, diagnostics, log };
}

/**
 * ARM Thumb assembly of one C file (level 5, FR-ED-6): what the compiler makes of the code at an optimization level.
 * Directives and debug lines are dropped; labels, instructions and comments stay.
 */
export async function assembleArm(toolchain: Toolchain, sysroot: Sysroot, request: CompileRequest & { file: string }): Promise<{ ok: true; text: string } | { ok: false; log: string }> {
  const problem = validateSourceFiles(request.files);
  if (problem) return { ok: false, log: problem };
  const tree = toTree([...request.files, ...Object.entries(sysroot).filter(([path]) => !path.startsWith("sysroot/lib/")).map(([path, content]) => ({ path, content }))]);
  const chunks: string[] = [];
  const capture = (bytes: Uint8Array | null) => void (bytes && chunks.push(new TextDecoder().decode(bytes)));
  let out: Tree | undefined;
  try {
    out = await toolchain.clang([...TARGET, `-std=${request.std}`, `-${request.optimization}`, "-fno-color-diagnostics", "-fno-asynchronous-unwind-tables", "-S", request.file, "-o", "out.s"], tree, { stdout: capture, stderr: capture });
  } catch (error) {
    if (error instanceof Error && typeof (error as { code?: unknown }).code === "number") return { ok: false, log: cleanLog(chunks.join("")) };
    throw error;
  }
  const raw = out?.["out.s"];
  const text = typeof raw === "string" ? raw : new TextDecoder().decode(raw as Uint8Array); // text outputs come back as strings
  const kept = text.split("\n").filter((line) => !/^\s*\.(?!L)/.test(line) && !/^\s*@/.test(line) && !/^\.Lfunc_end|^\.Ltmp|^\$/.test(line.trim()));
  return { ok: true, text: kept.join("\n").replace(/\n{3,}/g, "\n\n").trim() };
}
