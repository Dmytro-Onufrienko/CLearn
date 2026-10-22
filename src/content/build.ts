/**
 * Builds the course content with content-collections and collects every problem with the file it is in.
 * content-collections itself only logs invalid files and skips them; scripts/build-content.ts fails the build
 * on any problem instead, so a course with a silently missing lesson or task never deploys.
 */
import { createBuilder } from "@content-collections/core";
import { EventEmitter } from "node:events";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { checkLayout } from "./layout.ts";

type Failure = { error: Error; filePath?: string; collection?: { name: string; directory: string }; file?: { path: string } };

/** `watch`: keep rebuilding on changes (`pnpm dev`) and call `onRebuild` after each rebuild. */
export async function buildContent(
  configPath: string,
  watch?: { onRebuild: (result: { problems: string[]; documents: number }) => void },
): Promise<{ problems: string[]; documents: number }> {
  const root = dirname(configPath);
  const layout = () => (existsSync(join(root, "content")) ? checkLayout(root) : ["content/: the folder is missing"]);
  const problems = layout();
  let watching = false;
  let documents = 0;
  const where = (path: string) => path.replace(`${root}/`, "");
  const message = (event: string, { error, filePath, collection, file }: Failure) => {
    const text = error.message.replace(/^Error: /, "");
    if (event === "collector:read-error") return `${where(filePath!)}: cannot read: ${text}`;
    if (event === "collector:parse-error") return `${where(filePath!)}: cannot parse: ${text}`;
    if (event === "transformer:validation-error") return `${collection!.directory}/${file!.path}: ${text}`;
    return collection && event === "transformer:result-error" ? `${collection.name}: ${text}` : text;
  };
  // Our own emitter: files are read while the builder is created, before listeners could be added to its own.
  const events = new EventEmitter();
  const emitter = {
    on: (key: string, listener: (event: object) => void) => void events.on(key, listener),
    emit: (key: string, event: object) => {
      // In watch mode a changed file starts a fresh report (before the file is read again).
      if (key === "watcher:file-changed" || key === "watcher:config-changed") problems.splice(0, problems.length, ...layout());
      if (key === "builder:end") {
        documents = (event as { stats: { documents: number } }).stats.documents;
        if (watching) watch?.onRebuild({ problems: [...problems], documents });
      }
      if ("error" in event && key !== "watcher:subscribe-error") {
        problems.push(message(key, event as Failure));
        // A file that cannot be read or parsed triggers no rebuild in watch mode: report it at once.
        if (watching && key.startsWith("collector:")) watch?.onRebuild({ problems: [problems.at(-1)!], documents });
      }
      events.emit(key, event);
    },
  };
  // configName is the bundled config written to .content-collections/cache (the library default).
  const builder = await createBuilder(configPath, { configName: "content-collection-config.mjs" }, emitter as never);
  await builder.build();
  const result = { problems: [...problems], documents };
  if (watch) {
    await builder.watch();
    watching = true;
  }
  return result;
}
