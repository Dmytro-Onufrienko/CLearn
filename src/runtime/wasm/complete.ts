/**
 * Semantic completion by clang (`-code-completion-at`, G3-06): what can follow at a position of the learner's code,
 * with types and parameters. Runs in the compile worker (serve.ts) with the same headers as a compile.
 */
import { C_STANDARDS, CPP_STANDARDS, validateSourceFiles, type CompileRequest } from "../types.ts";
import { toTree, type Toolchain } from "./compile.ts";
import { SUPPORT_DIR, supportFiles } from "./support.ts";

/** `line` and `column` are 1-based; the column counts UTF-8 bytes, as clang does. */
export type CompletionRequest = CompileRequest & { file: string; line: number; column: number };
export type CompletionItem = { label: string; detail: string; kind: "function" | "variable" | "type" | "keyword" | "macro" | "other" };

const LIMIT = 300;

/** "COMPLETION: strlen : [#size_t#]strlen(<#const char *s#>)" → { label: "strlen", detail: "size_t strlen(const char *s)" }. */
export function parseCompletions(output: string): CompletionItem[] {
  const items: CompletionItem[] = [];
  for (const line of output.split("\n")) {
    const match = /^COMPLETION: (\S+) : (.*)$/.exec(line);
    if (!match || match[1] === "Pattern") continue;
    const raw = match[2]!;
    const type = /^\[#(.*?)#\]/.exec(raw)?.[1];
    const signature = raw.replace(/^\[#.*?#\]/, "").replace(/\[#.*?#\]/g, "").replace(/<#(.*?)#>/g, "$1").replace(/\{#(.*?)#\}/g, "$1");
    const isFunction = signature.includes("(");
    const kind = isFunction ? "function" : raw.startsWith("[#") ? "variable" : /^[A-Z0-9_]+$/.test(match[1]!) ? "macro" : "other";
    items.push({ label: match[1]!, detail: type ? `${type} ${signature}` : signature, kind });
    if (items.length === LIMIT) break;
  }
  return items;
}

export async function completeWasm(toolchain: Toolchain, request: CompletionRequest): Promise<CompletionItem[]> {
  const cpp = request.language === "cpp";
  if (validateSourceFiles(request.files) || !(cpp ? (CPP_STANDARDS as readonly string[]) : (C_STANDARDS as readonly string[])).includes(request.std)) return [];
  if (!request.files.some((f) => f.path === request.file)) return [];
  const tree = toTree([...request.files, ...supportFiles().filter((f) => f.path.endsWith(".h"))]);
  let output = "";
  const decoder = new TextDecoder();
  try {
    await toolchain[cpp ? "clang++" : "clang"](
      ["-fsyntax-only", `-std=${request.std}`, `-I${SUPPORT_DIR}`, "-Xclang", `-code-completion-at=${request.file}:${request.line}:${request.column}`, "-x", cpp ? "c++" : "c", request.file],
      tree,
      { stdout: (bytes) => void (bytes && (output += decoder.decode(bytes, { stream: true }))), stderr: null },
    );
  } catch {
    // Errors elsewhere in the code still leave the completions printed before them.
  }
  return parseCompletions(output);
}
