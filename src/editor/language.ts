/**
 * Editor intelligence for C and C++ (G3-06, G3-07): completion from the reference data (content/reference), keywords
 * and snippets, plus clang's semantic completion; hover documentation; compiler diagnostics as markers.
 */
import type * as monacoTypes from "monaco-editor"; // types only: Monaco itself is loaded from /rt/monaco at run time
import { allReferences } from "content-collections";
import type { Locale } from "../i18n/config";
import type { Diagnostic } from "../runtime/types";
import type { CompletionItem } from "../runtime/wasm/complete";

type Monaco = typeof monacoTypes;
type Editor = monacoTypes.editor.IStandaloneCodeEditor;
type Model = monacoTypes.editor.ITextModel;
type Position = monacoTypes.Position;

const SNIPPETS: [string, string][] = [
  ["main", "int main(void) {\n\t$0\n\treturn 0;\n}"],
  ["for", "for (int ${1:i} = 0; ${1:i} < ${2:n}; ${1:i}++) {\n\t$0\n}"],
  ["while", "while (${1:condition}) {\n\t$0\n}"],
  ["if", "if (${1:condition}) {\n\t$0\n}"],
  ["ifelse", "if (${1:condition}) {\n\t$2\n} else {\n\t$0\n}"],
  ["switch", "switch (${1:value}) {\ncase ${2:0}:\n\t$0\n\tbreak;\ndefault:\n\tbreak;\n}"],
  ["struct", "struct ${1:name} {\n\t${2:int field};\n};"],
  ["func", "${1:int} ${2:name}(${3:void}) {\n\t$0\n}"],
];

/** clang counts columns in UTF-8 bytes; Monaco in UTF-16 code units (1-based both). */
export function utf16Column(line: string, byteColumn: number): number {
  let bytes = 0;
  let units = 0;
  for (const char of line) {
    if (bytes >= byteColumn - 1) break;
    bytes += new TextEncoder().encode(char).length;
    units += char.length;
  }
  return units + 1;
}

/** "abc" in the line text before the cursor → its UTF-8 length + 1 (clang's column). */
export const byteColumn = (lineBeforeCursor: string) => new TextEncoder().encode(lineBeforeCursor).length + 1;

const registered = new WeakSet<object>();

/** Registers the providers once per Monaco instance. `semantic` asks clang (may give [] while it loads). */
export function registerLanguages(monaco: Monaco, locale: Locale, semantic: (model: Model, line: number, column: number) => Promise<CompletionItem[]>) {
  if (registered.has(monaco)) return;
  registered.add(monaco);
  const { CompletionItemKind: K, CompletionItemInsertTextRule } = monaco.languages;
  const reference = allReferences.flatMap((file) => file.entries.map((e) => ({ ...e, header: file.header })));
  const byName = new Map(reference.map((e) => [e.name, e]));
  const kinds = { function: K.Function, macro: K.Constant, type: K.Struct, constant: K.Constant, keyword: K.Keyword, variable: K.Variable, other: K.Text };
  const doc = (e: (typeof reference)[number]) => `${e.signature ? `\`${e.signature}\`\n\n` : ""}${e.summary[locale]}${e.header !== "keywords" ? `\n\n\`#include <${e.header}>\`` : ""}`;

  for (const language of ["c", "cpp"] as const) {
    monaco.languages.registerCompletionItemProvider(language, {
      triggerCharacters: [".", ">"],
      async provideCompletionItems(model: Model, position: Position) {
        const word = model.getWordUntilPosition(position);
        const range = { startLineNumber: position.lineNumber, endLineNumber: position.lineNumber, startColumn: word.startColumn, endColumn: word.endColumn };
        const before = model.getLineContent(position.lineNumber).slice(0, position.column - 1);
        const member = /(\.|->)\s*\w*$/.test(before);
        const fromClang = await semantic(model, position.lineNumber, byteColumn(before));
        const seen = new Set(fromClang.map((c) => c.label));
        const suggestions = fromClang.map((c) => ({ label: c.label, kind: kinds[c.kind], detail: c.detail, documentation: byName.get(c.label) ? { value: doc(byName.get(c.label)!) } : undefined, insertText: c.label, range, sortText: `0${c.label}` }));
        if (!member) {
          for (const e of reference) {
            if (!seen.has(e.name)) suggestions.push({ label: e.name, kind: kinds[e.kind], detail: e.signature ?? e.header, documentation: { value: doc(e) }, insertText: e.name, range, sortText: `1${e.name}` });
          }
          for (const [label, body] of SNIPPETS) {
            suggestions.push({ label, kind: K.Snippet, detail: body.split("\n")[0]!.replace(/\$\{\d+:([^}]*)\}/g, "$1"), documentation: undefined, insertText: body, range, sortText: `2${label}`, ...{ insertTextRules: CompletionItemInsertTextRule.InsertAsSnippet } });
          }
        }
        return { suggestions };
      },
    });
    monaco.languages.registerHoverProvider(language, {
      provideHover(model: Model, position: Position) {
        const word = model.getWordAtPosition(position);
        const entry = word && byName.get(word.word);
        return entry ? { contents: [{ value: doc(entry) }] } : null;
      },
    });
  }
}

/** Shows compiler diagnostics of `file` as markers (squiggles) in the editor. */
export function showDiagnostics(monaco: Monaco, editor: Editor, file: string, diagnostics: Diagnostic[]) {
  const model = editor.getModel();
  if (!model) return;
  const severity = { error: monaco.MarkerSeverity.Error, warning: monaco.MarkerSeverity.Warning, note: monaco.MarkerSeverity.Info };
  const markers = diagnostics
    .filter((d) => d.file === file && d.line !== undefined && d.line <= model.getLineCount())
    .map((d) => {
      const text = model.getLineContent(d.line!);
      const start = d.column ? utf16Column(text, d.column) : 1;
      const word = model.getWordAtPosition({ lineNumber: d.line!, column: start });
      return { severity: severity[d.severity], message: d.flag ? `${d.message} [${d.flag}]` : d.message, startLineNumber: d.line!, endLineNumber: d.line!, startColumn: start, endColumn: word ? word.endColumn : start + 1 };
    });
  monaco.editor.setModelMarkers(model, "clang", markers);
}
