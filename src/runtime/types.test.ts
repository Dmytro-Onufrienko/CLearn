import { expect, expectTypeOf, test } from "vitest";
import { validateSourceFiles, type EmulatorMetrics, type RunResult, type Runtime } from "./types";

// Checked by tsc in `pnpm typecheck`: a runtime's results carry its own metrics type.
test("runtime results are typed by runtime", () => {
  expectTypeOf<Awaited<ReturnType<Runtime<EmulatorMetrics>["run"]>>>().toEqualTypeOf<RunResult<EmulatorMetrics>>();
});

const files = (...paths: string[]) => paths.map((path) => ({ path, content: "" }));

test.each([["main.c"], ["main.c", "list.h", "lib/list.c"], ["a-b_c.1.c"], ["startup.c", "link.ld"], ["Main.cpp"]])(
  "accepts %j",
  (...paths) => {
    expect(validateSourceFiles(files(...paths))).toBeNull();
  },
);

test.each([
  ["", "invalid"],
  ["/etc/passwd", "invalid"],
  ["../x.c", "invalid"],
  ["lib/../../x.c", "invalid"],
  ["./main.c", "invalid"],
  ["...", "invalid"],
  [".h", "invalid"],
  ["-o", "invalid"],
  ["a/-include", "invalid"],
  ["__clearn/malloc.c", "invalid"],
  ["a//b.c", "invalid"],
  ["main.c/", "invalid"],
  ["ма.c", "invalid"],
  ["a b.c", "invalid"],
  ["x\\y.c", "invalid"],
  ["a".repeat(129), "invalid"],
])("rejects %j", (path, problem) => {
  expect(validateSourceFiles(files(path))).toMatch(new RegExp(`^${problem} path`));
});

test("rejects paths that differ only in case", () => {
  expect(validateSourceFiles(files("main.c", "MAIN.C"))).toBe("duplicate path: MAIN.C");
});

test("rejects a file that is also used as a folder", () => {
  expect(validateSourceFiles(files("lib", "lib/list.c"))).toBe("path used as both file and folder: lib");
});
