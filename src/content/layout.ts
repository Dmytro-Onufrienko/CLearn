/**
 * Checks the shape of the content/ tree before content-collections reads it. content-collections only reads files
 * matching its include patterns and drops empty files without a word; this check makes every other file a problem:
 * an unknown name or place (`task.yml`, `lesson.mdx`, a lesson one folder too deep), an empty text file, a folder
 * missing its own file (level.yaml, module.yaml, both lessons, task.yaml), duplicate order numbers or slugs.
 * Files and folders starting with "." (.gitkeep, .DS_Store) are ignored. Inside a task, the contents of starter/,
 * reference/, wrong/, tests/, hidden/ and provided/ are checked by content-collections.ts (they depend on task.yaml).
 */
import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { ORDERED_NAME } from "./schemas.ts";

const TEXT = /\.(ya?ml|mdx?)$/;
const TASK_FILES = new Set(["task.yaml", "gen.ts", "checker.ts", "checks.ts", ...["statement", "hints", "solution-note"].flatMap((t) => [`${t}.uk.md`, `${t}.en.md`])]);
const TASK_FOLDERS = new Set(["starter", "reference", "wrong", "tests", "hidden", "provided"]);

type Entry = { name: string; path: string; folder: boolean };

export function checkLayout(root: string): string[] {
  const problems: string[] = [];
  const problem = (path: string, message: string) => problems.push(`${path}: ${message}`);

  function list(path: string): Entry[] {
    return readdirSync(join(root, path))
      .filter((name) => !name.startsWith("."))
      .map((name) => {
        const entry = { name, path: `${path}/${name}`, folder: statSync(join(root, path, name)).isDirectory() };
        if (!entry.folder && TEXT.test(name) && statSync(join(root, entry.path)).size === 0) problem(entry.path, "the file is empty");
        return entry;
      });
  }

  /** Files must be `allowed` (and the `required` ones present); folders must be NN-slug with unique numbers and slugs. */
  function ordered(path: string, required: string[], allowed: Set<string>, visit: (folder: Entry) => void) {
    const entries = list(path);
    for (const name of required) if (!entries.some((e) => !e.folder && e.name === name)) problem(path, `missing ${name}`);
    const seen = { order: new Map<string, string>(), slug: new Map<string, string>() };
    for (const entry of entries) {
      if (!entry.folder) {
        if (!allowed.has(entry.name)) problem(entry.path, `unexpected file here (expected: ${[...allowed].join(", ") || "folders only"})`);
        continue;
      }
      const match = ORDERED_NAME.exec(entry.name);
      if (!match) {
        problem(entry.path, 'folder must be named NN-slug (two digits, a dash, lowercase words)');
        continue;
      }
      for (const [kind, key] of [["order", match[1]!], ["slug", match[2]!]] as const) {
        const other = seen[kind].get(key);
        if (other) problem(entry.path, `same ${kind === "order" ? "number" : "slug"} as ${other}`);
        seen[kind].set(key, entry.name);
      }
      visit(entry);
    }
  }

  const top = list("content");
  for (const entry of top) {
    const known = entry.folder ? ["levels", "errors", "reference"].includes(entry.name) : entry.name === "README.md";
    if (!known) problem(entry.path, "unexpected here (content/ holds levels/, errors/, reference/, README.md)");
  }
  for (const folder of ["errors", "reference"]) {
    if (!top.some((e) => e.name === folder)) continue;
    for (const entry of list(`content/${folder}`)) {
      if (entry.folder || !entry.name.endsWith(".yaml")) problem(entry.path, "expected only .yaml files here");
    }
  }
  if (!top.some((e) => e.name === "levels")) return problems;

  ordered("content/levels", [], new Set(), (level) =>
    ordered(level.path, ["level.yaml"], new Set(["level.yaml"]), (module) =>
      ordered(module.path, ["module.yaml"], new Set(["module.yaml"]), (topic) => {
        const lessons = ["lesson.uk.mdx", "lesson.en.mdx"];
        const entries = list(topic.path);
        for (const name of lessons) if (!entries.some((e) => !e.folder && e.name === name)) problem(topic.path, `missing ${name}`);
        for (const entry of entries) {
          if (entry.folder ? entry.name !== "tasks" : ![...lessons, "quiz.yaml"].includes(entry.name)) problem(entry.path, "unexpected here (a topic holds lesson.uk.mdx, lesson.en.mdx, quiz.yaml, tasks/)");
        }
        if (!entries.some((e) => e.folder && e.name === "tasks")) return;
        ordered(`${topic.path}/tasks`, [], new Set(), (task) => {
          const files = list(task.path);
          if (!files.some((e) => !e.folder && e.name === "task.yaml")) problem(task.path, "missing task.yaml");
          for (const entry of files) {
            if (!(entry.folder ? TASK_FOLDERS : TASK_FILES).has(entry.name)) {
              problem(entry.path, `unexpected here (a task holds ${[...TASK_FILES].join(", ")} and ${[...TASK_FOLDERS].map((f) => `${f}/`).join(", ")})`);
            }
          }
        });
      }),
    ),
  );
  return problems;
}
