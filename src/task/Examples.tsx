import type { TaskData } from "../content/task";
import type { Dictionary } from "../i18n/dictionary";

const fill = (text: string, values: Record<string, string | number>) => text.replace(/\{(\w+)\}/g, (_, k: string) => String(values[k]));
const pre = "mt-1 overflow-x-auto rounded bg-surface p-3 font-mono text-sm";

/**
 * Under a structured statement (redesign §5): the examples are the task's visible tests, so they can never disagree
 * with what is checked; "how it is checked" comes from the task's tests and declared complexity.
 */
export function Examples({ task, t }: { task: TaskData; t: Dictionary["task"] }) {
  const visible = task.tests.filter((x) => !x.hidden);
  const hidden = task.tests.length - visible.length;
  const shown = task.kind === "embedded" ? [] : visible.filter((x) => x.input || x.expected);
  return (
    <>
      {shown.length > 0 && (
        <section className="mt-8">
          <h2 className="text-xl font-semibold">{t.examples}</h2>
          {shown.map((x, i) => (
            <div key={x.name} className="mt-4">
              {shown.length > 1 && <p className="font-semibold">{fill(t.example, { n: i + 1 })}</p>}
              <div className="mt-1 grid grid-cols-2 gap-3">
                <div>
                  <p className="text-sm text-text-muted">{t.input}</p>
                  {x.input ? <pre className={pre}>{x.input}</pre> : <p className="mt-1 text-sm italic text-text-muted">{t.noInput}</p>}
                </div>
                <div>
                  <p className="text-sm text-text-muted">{t.expected}</p>
                  <pre className={pre}>{x.expected}</pre>
                </div>
              </div>
            </div>
          ))}
        </section>
      )}
      <section className="mt-8">
        <h2 className="text-xl font-semibold">{t.howChecked}</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>{fill(task.kind === "embedded" ? t.checkedBoard : t.checkedTests, { visible: visible.length, hidden })}</li>
          {task.complexity && <li>{fill(t.checkedComplexity, { time: task.complexity.time, memory: task.complexity.memory })}</li>}
          <li>{fill(t.checkedStandard, { std: task.std.allowed.join(", ") })}</li>
        </ul>
      </section>
    </>
  );
}
