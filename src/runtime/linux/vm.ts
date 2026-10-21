/**
 * Level 8 programs on a real Linux (plan §2.4): compile with tcc and run inside a v86 VM restored from the saved
 * state built by scripts/build-linux-image.ts (facts used here: docs/linux-image.md).
 *
 * Every compile and every run gets a fresh VM from the state kept in memory (about 90 ms): leftover processes
 * (a child that outlived `timeout`, a fork bomb) and files never reach the next run. (`restore_state` on a running
 * VM stalls the guest's timers for tens of seconds, so a new instance is created instead.)
 * Environment-agnostic: the browser worker and the Node worker pass the v86 constructor, the compiled v86 module,
 * the state and where the image files are.
 *
 * Commands go over the serial console and end with a marker; program input and output go through files on the 9p
 * root filesystem (each VM is new, so the guest never caches an older version of a file).
 */
import type { V86, V86Options } from "v86";
import { validateSourceFiles, type CompileRequest, type CompileResult, type Diagnostic, type LinuxMetrics, type RunRequest, type RunResult } from "../types.ts";

export type Machine = {
  V86: typeof V86;
  /** v86.wasm, compiled once per worker. */
  module: WebAssembly.Module;
  /** state.bin.zst of the image, kept in memory; each VM gets a copy. */
  state: ArrayBuffer;
  /** Folder of the image: bios/, flat/, fs.json (a URL in the browser, a path in Node). */
  image: string;
};

const MEMORY_BYTES = 128 << 20; // must match the image (manifest.json)
/** Address space cap for the program, below the guest's free memory, so it gets NULL instead of the OOM killer. */
export const PROGRAM_MEMORY_KIB = 64 * 1024;
/** Setup and compile commands; a run waits `wallMs` + LINUX_RUN_GRACE_MS. */
const COMMAND_LIMIT_MS = 60_000;
/** The VM stops the program itself after `wallMs`; collecting the results takes well under this. */
export const LINUX_RUN_GRACE_MS = 10_000;
const DIR = "/w";
const MARKER = "__CLEARN_DONE__";

class Vm {
  private output = "";
  private readonly emulator: V86;

  private constructor(emulator: V86) {
    this.emulator = emulator;
    emulator.add_listener("serial0-output-byte", (byte: number) => (this.output += String.fromCharCode(byte)));
  }

  static async start(machine: Machine): Promise<Vm> {
    const options: V86Options = {
      wasm_fn: async (imports) => (await WebAssembly.instantiate(machine.module, imports)).exports,
      bios: { url: `${machine.image}/bios/seabios.bin` },
      vga_bios: { url: `${machine.image}/bios/vgabios.bin` },
      memory_size: MEMORY_BYTES,
      vga_memory_size: 2 << 20,
      autostart: true,
      filesystem: { baseurl: `${machine.image}/flat`, basefs: `${machine.image}/fs.json` },
      initial_state: { buffer: machine.state.slice(0) },
    };
    const vm = new Vm(new machine.V86(options));
    await new Promise<void>((resolve) => vm.emulator.add_listener("emulator-ready", () => resolve()));
    return vm;
  }

  /** Runs a shell line; resolves when it has finished (its output goes to files, not to the console). */
  async command(line: string, limitMs = COMMAND_LIMIT_MS): Promise<void> {
    const from = this.output.length;
    // The marker is split in the command so the echoed input line never matches it.
    this.emulator.serial0_send(`${line}; echo ${MARKER.slice(0, 8)}""${MARKER.slice(8)}\n`);
    const deadline = Date.now() + limitMs;
    while (!this.output.includes(`${MARKER}\r\n`, from)) {
      if (Date.now() > deadline) throw new Error(`the Linux VM did not answer: ${this.output.slice(from).slice(-500)}`);
      await new Promise((resolve) => setTimeout(resolve, 5));
    }
  }

  write(path: string, data: Uint8Array): Promise<void> {
    return this.emulator.create_file(path, data);
  }

  /** null when the file does not exist. */
  async read(path: string): Promise<Uint8Array | null> {
    try {
      return await this.emulator.read_file(path);
    } catch {
      return null;
    }
  }

  async destroy(): Promise<void> {
    await this.emulator.destroy();
  }
}

async function withVm<T>(machine: Machine, work: (vm: Vm) => Promise<T>): Promise<T> {
  const vm = await Vm.start(machine);
  try {
    return await work(vm);
  } finally {
    await vm.destroy();
  }
}

const encoder = new TextEncoder();
const decode = (data: Uint8Array | null) => (data ? new TextDecoder().decode(data) : "");

/** tcc diagnostics: "main.c:3: error: …", "main.c:3: warning: …", "tcc: error: undefined symbol 'f'". */
export function parseTccDiagnostics(log: string): Diagnostic[] {
  const diagnostics: Diagnostic[] = [];
  for (const line of log.split("\n")) {
    const match = /^(?:(?:tcc: )|(.+?):(\d+): )(error|warning|note): (.*)$/.exec(line.trimEnd());
    if (!match) continue;
    const [, file, row, severity, message] = match;
    diagnostics.push({ ...(file && { file: file.replace(/^\.\//, ""), line: Number(row) }), severity: severity as Diagnostic["severity"], message: message! });
  }
  return diagnostics;
}

const failure = (message: string): CompileResult => ({ ok: false, diagnostics: [{ severity: "error", message }], log: message });

/**
 * C only (tcc). `std` goes to tcc as -std=… (tcc knows c99 and c11 and treats others like them); `optimization`
 * is ignored (tcc does not optimize). The result is an i386 ELF executable.
 */
export async function compileLinux(machine: Machine, request: CompileRequest): Promise<CompileResult> {
  const problem = validateSourceFiles(request.files);
  if (problem) return failure(problem);
  if (request.language !== "c") return failure("the Linux runtime compiles C only (tcc)");
  if (!/^(c|gnu)\d\d$/.test(request.std)) return failure(`unsupported standard: ${request.std}`);
  const sources = request.files.filter((f) => f.path.endsWith(".c")).map((f) => f.path);
  if (sources.length === 0) return failure("no .c files to compile");

  return withVm(machine, async (vm) => {
    // Paths are validated: letters, digits, `_`, `-`, `.`, `/` only, so they are safe in the shell line.
    const dirs = new Set(request.files.map((f) => f.path.split("/").slice(0, -1).join("/")).filter(Boolean));
    await vm.command(`mkdir -p ${DIR} ${[...dirs].map((d) => `${DIR}/${d}`).join(" ")}`);
    for (const file of request.files) await vm.write(`${DIR}/${file.path}`, encoder.encode(file.content));
    await vm.command(`cd ${DIR} && tcc -Wall -std=${request.std} -o .clearn-program ${sources.join(" ")} -lm > .clearn-log 2>&1; echo $? > .clearn-rc`);
    const log = decode(await vm.read(`${DIR}/.clearn-log`)).trimEnd();
    const program = await vm.read(`${DIR}/.clearn-program`);
    const diagnostics = parseTccDiagnostics(log);
    if (decode(await vm.read(`${DIR}/.clearn-rc`)).trim() !== "0" || !program) {
      return { ok: false, diagnostics: diagnostics.length ? diagnostics : [{ severity: "error", message: log || "tcc failed" }], log };
    }
    return { ok: true, artifact: { kind: "linux", data: program }, diagnostics, log };
  });
}

const SIGNALS: Record<number, string> = { 4: "SIGILL", 6: "SIGABRT", 7: "SIGBUS", 8: "SIGFPE", 9: "SIGKILL", 11: "SIGSEGV", 13: "SIGPIPE", 15: "SIGTERM" };
const SIGKILL = 9;
const SIGXFSZ = 25;

/**
 * Runs the program as root in a fresh VM: stdin from a file, stdout and stderr to files capped by `ulimit -f`
 * (`outputBytes` each, then checked together), address space capped at PROGRAM_MEMORY_KIB, killed by `timeout`
 * after `wallMs`. `work` and `memoryBytes` do not apply (types.ts). Peak RSS and wall time come from busybox `time`.
 * The program runs in its own session (`setsid` execs in place), so `kill(0, sig)` reaches only its own processes.
 * It can still stop the runner on purpose (kill its parent, write to the serial console): then the results are
 * missing, and the run is reported as a crash, never as a normal exit.
 * `onStarted` fires when the VM is ready and the files are in place: the caller's wall-clock backstop starts there.
 */
export async function runLinux(machine: Machine, program: Uint8Array, request: RunRequest, onStarted: () => void = () => {}): Promise<RunResult<LinuxMetrics>> {
  const { limits } = request;
  return withVm(machine, async (vm) => {
    await vm.command(`mkdir -p ${DIR}`);
    await vm.write(`${DIR}/program`, program);
    await vm.write(`${DIR}/stdin`, encoder.encode(request.stdin));
    onStarted();
    const blocks = Number.isFinite(limits.outputBytes) ? Math.ceil(limits.outputBytes / 512) + 1 : "unlimited";
    const timeout = Number.isFinite(limits.wallMs) ? `timeout -s KILL ${(limits.wallMs / 1000).toFixed(3)} ` : "";
    await vm.command(
      `cd ${DIR} && chmod +x program && (ulimit -f ${blocks} -v ${PROGRAM_MEMORY_KIB}; ` +
        `time -o .clearn-time -f '%M %e' ${timeout}setsid ./program < stdin > stdout 2> stderr; echo $? > .clearn-rc)`,
      limits.wallMs + LINUX_RUN_GRACE_MS,
    );
    const [stdoutBytes, stderrBytes, timeLog] = [await vm.read(`${DIR}/stdout`), await vm.read(`${DIR}/stderr`), decode(await vm.read(`${DIR}/.clearn-time`))];
    const rc = decode(await vm.read(`${DIR}/.clearn-rc`)).trim();
    const stdout = decode(stdoutBytes);
    const stderr = decode(stderrBytes);
    const report = /^(\d+) (\d+(?:\.\d+)?)$/.exec(timeLog.trim().split("\n").at(-1) ?? "");
    if (!/^\d+$/.test(rc) || !report) {
      return { stdout, stderr, exitCode: null, fault: { type: "crash", message: "the program stopped the runner; its results are missing" }, metrics: null };
    }
    // busybox time exits with the signal number for a killed program; its report tells the two apart.
    const signal = Number(/terminated by signal (\d+)/.exec(timeLog)?.[1] ?? NaN);
    const wallMs = Math.round(Number(report[2]) * 1000);
    const metrics: LinuxMetrics = { kind: "linux", maxRssBytes: Number(report[1]) * 1024, wallMs };
    const outputBytes = (stdoutBytes?.length ?? 0) + (stderrBytes?.length ?? 0);

    if (signal === SIGKILL && timeout && wallMs >= limits.wallMs - 50) {
      return { stdout, stderr, exitCode: null, fault: { type: "wall-limit" }, metrics: null };
    }
    if (signal === SIGXFSZ || outputBytes > limits.outputBytes) {
      return { stdout, stderr, exitCode: null, fault: { type: "output-limit" }, metrics };
    }
    if (Number.isFinite(signal)) {
      return { stdout, stderr, exitCode: null, fault: { type: "crash", message: `killed by signal ${signal} (${SIGNALS[signal] ?? "unknown"})` }, metrics };
    }
    return { stdout, stderr, exitCode: Number(rc), fault: null, metrics };
  });
}
