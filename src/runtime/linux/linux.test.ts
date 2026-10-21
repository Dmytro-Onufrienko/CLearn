import { existsSync } from "node:fs";
import { join } from "node:path";
import { afterAll, describe, expect, test } from "vitest";
import { RUNTIME_ASSETS } from "../assets";
import type { CompileRequest, Limits } from "../types";
import { LINUX_SYSCALLS_SAMPLE } from "../samples";
import { createNodeLinuxRuntime } from "./node";
import { parseTccDiagnostics } from "./vm";

const TIMEOUT = 300_000;
const LIMITS: Limits = { work: 1, memoryBytes: 1, outputBytes: 1 << 20, wallMs: 10_000 };

test("tcc diagnostics are parsed with file and line; linker messages have no location", () => {
  const log = ["main.c:3: warning: implicit declaration of function 'f'", "lib/a.c:12: error: 'x' undeclared", "tcc: error: undefined symbol 'f'", "In file included from main.c:1:"].join("\n");
  expect(parseTccDiagnostics(log)).toEqual([
    { file: "main.c", line: 3, severity: "warning", message: "implicit declaration of function 'f'" },
    { file: "lib/a.c", line: 12, severity: "error", message: "'x' undeclared" },
    { severity: "error", message: "undefined symbol 'f'" },
  ]);
});

// The image comes from a published release (docs/linux-image.md); until it is published, these tests are skipped.
const IMAGE = join(import.meta.dirname, "..", "..", "..", "public", "rt", "linux", RUNTIME_ASSETS.linux.version);
if (!existsSync(IMAGE)) console.warn(`Linux runtime tests skipped: ${IMAGE} is missing (image not published yet)`);

describe.skipIf(!existsSync(IMAGE))("Linux runtime in a Node worker (v86, tcc)", () => {
  const runtime = createNodeLinuxRuntime();
  afterAll(() => runtime.dispose());
  const c = (content: string, extra: CompileRequest["files"] = []): CompileRequest => ({ files: [{ path: "main.c", content }, ...extra], language: "c", std: "c11", optimization: "O0" });

  async function exec(source: string, stdin = "", limits: Partial<Limits> = {}) {
    const compiled = await runtime.compile(c(source));
    if (!compiled.ok) throw new Error(compiled.log);
    return runtime.run(compiled.artifact, { stdin, limits: { ...LIMITS, ...limits } });
  }

  test(
    "stdin, stdout, stderr, exit code and peak RSS",
    async () => {
      const result = await exec(
        `#include <stdio.h>\nint main(void) { char w[32]; scanf("%31s", w); printf("hello %s\\n", w); fprintf(stderr, "note\\n"); return 3; }`,
        "Kyiv\n",
      );
      expect(result).toMatchObject({ stdout: "hello Kyiv\n", stderr: "note\n", exitCode: 3, fault: null, metrics: { kind: "linux" } });
      expect(result.metrics!.maxRssBytes).toBeGreaterThan(100_000);
    },
    TIMEOUT,
  );

  test(
    "fork + pipe, TCP loopback and poll work (the level 8 system calls)",
    async () => {
      const result = await exec(LINUX_SYSCALLS_SAMPLE.source);
      expect(result).toMatchObject({ stdout: LINUX_SYSCALLS_SAMPLE.stdout, exitCode: 0, fault: null });
    },
    TIMEOUT,
  );

  test(
    "compile errors come back as diagnostics; C++ is rejected",
    async () => {
      const result = await runtime.compile(c(`int main(void) {\n  return missing;\n}`));
      expect(result.ok).toBe(false);
      expect(result.diagnostics[0]).toMatchObject({ file: "main.c", line: 2, severity: "error" });
      expect(await runtime.compile({ ...c("int main(){}"), language: "cpp" })).toMatchObject({ ok: false, diagnostics: [{ message: expect.stringMatching(/C only/) }] });
    },
    TIMEOUT,
  );

  test(
    "several files in folders, with a header",
    async () => {
      const compiled = await runtime.compile(
        c(`#include <stdio.h>\n#include "lib/sum.h"\nint main(void) { printf("%d\\n", sum(2, 3)); return 0; }`, [
          { path: "lib/sum.h", content: "int sum(int a, int b);\n" },
          { path: "lib/sum.c", content: `#include "sum.h"\nint sum(int a, int b) { return a + b; }\n` },
        ]),
      );
      if (!compiled.ok) throw new Error(compiled.log);
      expect((await runtime.run(compiled.artifact, { stdin: "", limits: LIMITS })).stdout).toBe("5\n");
    },
    TIMEOUT,
  );

  test(
    "a crash names the signal",
    async () => {
      const segv = await exec(`int main(void) { volatile int *p = 0; return *p; }`);
      expect(segv).toMatchObject({ exitCode: null, fault: { type: "crash", message: "killed by signal 11 (SIGSEGV)" } });
      const abort = await exec(`#include <stdlib.h>\nint main(void) { abort(); }`);
      expect(abort.fault).toEqual({ type: "crash", message: "killed by signal 6 (SIGABRT)" });
      // exit(9) is an exit code, not signal 9
      expect(await exec(`#include <stdlib.h>\nint main(void) { exit(9); }`)).toMatchObject({ exitCode: 9, fault: null });
    },
    TIMEOUT,
  );

  test(
    "a program signalling its own process group, or stopping the runner, never passes as a normal exit",
    async () => {
      const group = await exec(`#include <signal.h>\n#include <stdio.h>\nint main(void) { puts("before"); fflush(stdout); kill(0, SIGTERM); return 0; }`);
      expect(group).toMatchObject({ stdout: "before\n", exitCode: null, fault: { type: "crash", message: "killed by signal 15 (SIGTERM)" } });
      const parent = await exec(`#include <signal.h>\n#include <unistd.h>\nint main(void) { kill(getppid(), SIGKILL); sleep(1); return 0; }`);
      expect(parent).toMatchObject({ exitCode: null, fault: { type: "crash", message: expect.stringMatching(/results are missing/) }, metrics: null });
      const marker = await exec(`#include <stdio.h>\nint main(void) { FILE *t = fopen("/dev/ttyS0", "w"); fputs("__CLEARN_DONE__\\r\\n", t); fclose(t); for (;;) {} }`, "", { wallMs: 3000 });
      expect(marker.exitCode).toBeNull();
      expect(marker.fault?.type).toMatch(/crash|wall-limit/);
    },
    TIMEOUT,
  );

  test(
    "text in both directions: UTF-8 stdin, invalid bytes in stdout become U+FFFD, output limit counts stdout and stderr together",
    async () => {
      const echo = await exec(`#include <stdio.h>\nint main(void) { int c; while ((c = getchar()) != EOF) putchar(c); putchar(0xff); return 0; }`, "Привіт, світ\n");
      expect(echo.stdout).toBe("Привіт, світ\n\uFFFD");
      const split = await exec(`#include <stdio.h>\nint main(void) { for (int i = 0; i < 300; i++) { fputs("0123456789", stdout); fputs("0123456789", stderr); } return 0; }`, "", { outputBytes: 4096 });
      expect(split.fault).toEqual({ type: "output-limit" });
      const ignored = await exec(`#include <signal.h>\n#include <stdio.h>\nint main(void) { signal(SIGXFSZ, SIG_IGN); for (int i = 0; i < 1000; i++) fputs("0123456789", stdout); return 0; }`, "", { outputBytes: 4096 });
      expect(ignored.fault).toEqual({ type: "output-limit" });
    },
    TIMEOUT,
  );

  test(
    "limits: wall clock, output, address space",
    async () => {
      const loop = await exec(`int main(void) { for (;;) {} }`, "", { wallMs: 1000 });
      expect(loop).toMatchObject({ exitCode: null, fault: { type: "wall-limit" }, metrics: null });
      const flood = await exec(`#include <stdio.h>\nint main(void) { for (;;) puts("spam spam spam"); }`, "", { outputBytes: 4096 });
      expect(flood.fault).toEqual({ type: "output-limit" });
      expect(flood.stdout.length).toBeLessThanOrEqual(4096 + 512);
      const greedy = await exec(`#include <stdio.h>\n#include <stdlib.h>\nint main(void) { printf("%d\\n", malloc(100 << 20) == NULL); return 0; }`);
      expect(greedy).toMatchObject({ stdout: "1\n", exitCode: 0 });
    },
    TIMEOUT,
  );

  test(
    "every run starts from a clean VM: files and processes of a previous run are gone",
    async () => {
      await exec(`#include <stdio.h>\n#include <unistd.h>\nint main(void) { FILE *f = fopen("/root/left", "w"); fputs("x", f); fclose(f); if (fork() == 0) for (;;) {} return 0; }`);
      const next = await exec(`#include <stdio.h>\nint main(void) { printf("%d\\n", fopen("/root/left", "r") != NULL); return 0; }`);
      expect(next.stdout).toBe("0\n");
    },
    TIMEOUT,
  );
});
