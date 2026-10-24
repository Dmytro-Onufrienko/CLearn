/**
 * The request context (FR-AI-2, FR-AI-3): a short project description, the page text, the learner's code and the
 * last verdict, cut to a fixed budget. The budget (~16k characters, ~5k tokens) fits the smallest free limit in the
 * chain (Groq's free tokens-per-minute), not only the models' context windows.
 */
import { z } from "zod";
import type { ChatMessage } from "./chain";

export const LIMITS = { page: 5000, code: 5000, verdict: 1500, history: 3000, question: 1500 };

export const aiRequestSchema = z.object({
  locale: z.enum(["uk", "en"]),
  page: z.object({ kind: z.enum(["lesson", "task"]), title: z.string().max(300), text: z.string().max(200_000) }),
  code: z.string().max(200_000).optional(),
  verdict: z.string().max(50_000).optional(),
  history: z.array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().max(50_000) })).max(100),
  question: z.string().min(1).max(20_000),
});
export type AiRequest = z.infer<typeof aiRequestSchema>;

const SYSTEM = {
  uk: `Ти — помічник у CLearn, приватному курсі C і C++ для оборонних технологій (БПЛА, радіо, автопілоти, мікроконтролери STM32, вбудований Linux). Учень працює з уроком чи задачею, текст яких нижче. Відповідай українською, коротко й по суті, без вступів. Спершу дай підказку чи напрям, а не готове рішення; повне рішення — лише якщо учень прямо попросить. Код — у блоках \`\`\`c чи \`\`\`cpp. Якщо не впевнений — скажи прямо.`,
  en: `You are the assistant in CLearn, a private C and C++ course for defense tech (UAVs, radio, autopilots, STM32 microcontrollers, embedded Linux). The learner is working on the lesson or task whose text is below. Answer in English, briefly and to the point, with no preamble. Give a hint or a direction first, not a ready solution; a full solution only if the learner explicitly asks for it. Code goes in \`\`\`c or \`\`\`cpp blocks. If you are not sure, say so.`,
};

/** The start of a long text; for code, the start and the end (where the bug often is not, and the cursor often is). */
export function trim(text: string, max: number, keepEnd = false): string {
  if (text.length <= max) return text;
  if (!keepEnd) return `${text.slice(0, max)}\n[…]`;
  const half = Math.floor(max / 2);
  return `${text.slice(0, half)}\n[…]\n${text.slice(text.length - half)}`;
}

export function buildMessages(req: AiRequest): ChatMessage[] {
  const label = req.locale === "uk" ? { lesson: "Урок", task: "Задача", code: "Код учня", verdict: "Останній результат" } : { lesson: "Lesson", task: "Task", code: "The learner's code", verdict: "The last result" };
  const parts = [SYSTEM[req.locale], `${label[req.page.kind]}: ${req.page.title}\n\n${trim(req.page.text, LIMITS.page)}`];
  if (req.code?.trim()) parts.push(`${label.code}:\n${trim(req.code, LIMITS.code, true)}`);
  if (req.verdict?.trim()) parts.push(`${label.verdict}:\n${trim(req.verdict, LIMITS.verdict)}`);

  // The latest turns that fit the budget, oldest first.
  const history: ChatMessage[] = [];
  let left = LIMITS.history;
  for (const m of [...req.history].reverse()) {
    if (m.content.length > left) break;
    left -= m.content.length;
    history.unshift(m);
  }
  return [{ role: "system", content: parts.join("\n\n---\n\n") }, ...history, { role: "user", content: trim(req.question, LIMITS.question) }];
}
