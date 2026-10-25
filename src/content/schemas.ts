/**
 * Schemas of the course content (content/, plan §3.1, spec §5–7). content-collections.ts applies them; the build
 * fails with the file and the field when content does not match (scripts/build-content.ts).
 *
 * Layout (`NN-` prefixes give the order; the rest of the name is the slug):
 *   content/levels/NN-level/level.yaml
 *   content/levels/NN-level/NN-module/module.yaml
 *   content/levels/NN-level/NN-module/NN-topic/lesson.{uk,en}.mdx
 *   content/levels/NN-level/NN-module/NN-topic/quiz.yaml        "check yourself" questions (or the test's questions)
 *   content/levels/NN-level/NN-module/NN-topic/tasks/NN-task/task.yaml + files (plan §3.1, layout.ts)
 *   content/errors/*.yaml       compiler message → human explanation
 *   content/reference/*.yaml    libc / C++ data for completion and hover
 */
import { z } from "zod";
import { COMPLEXITY_CLASSES } from "../judge/complexity.ts";
import { C_STANDARDS, CPP_STANDARDS, DEFAULT_LIMITS } from "../runtime/types.ts";

/** Both languages, both required (FR-I18N-2). */
export const bilingual = z.object({ uk: z.string().trim().min(1), en: z.string().trim().min(1) }).strict();

/** Directory names: two-digit order, then a slug. */
export const ORDERED_NAME = /^(\d\d)-([a-z0-9]+(?:-[a-z0-9]+)*)$/;

export const STANDARDS = [...C_STANDARDS, ...CPP_STANDARDS] as const;
const standard = z.enum(STANDARDS);

export const levelSchema = z
  .object({
    title: bilingual,
    summary: bilingual,
    /** Where the level's code runs (spec §10). */
    runtime: z.enum(["wasm", "emulator", "linux"]),
    /** Test content (G3-13): shown only in builds with NEXT_PUBLIC_CLEARN_SMOKE=1, never in production. */
    fixture: z.boolean().default(false),
  })
  .strict();

export const moduleSchema = z.object({ title: bilingual }).strict();

export const lessonSchema = z
  .object({
    title: z.string().trim().min(1),
    summary: z.string().trim().min(1),
    /** Minimum standard of the lesson's content, shown as a badge (FR-LES-3). */
    standard: standard.optional(),
    /** Topic ids ("basics/pointers/arrays") the lesson builds on; G3-02 checks they come earlier. */
    prerequisites: z.array(z.string().regex(/^[a-z0-9-]+\/[a-z0-9-]+\/[a-z0-9-]+$/, "a topic id: level/module/topic")).default([]),
    /** A lesson, a module test (the module's last topic) or a level exam (the level's last topic). */
    kind: z.enum(["lesson", "test", "exam"]).default("lesson"),
    content: z.string(),
  })
  .strict();

/** Text of an answer option: in both languages, or one string for both (a number, a line of output, code). */
const optionText = z.union([z.string().trim().min(1), bilingual]);

/**
 * "Check yourself" questions of a topic (quiz.yaml): pick one, pick several, or type a short answer. A question with
 * `run: true` shows `code` and asks what it prints: the content verifier runs the code and checks the correct option
 * (or the first accepted answer) equals the output.
 */
export const quizSchema = z
  .object({
    questions: z
      .array(
        z
          .object({
            kind: z.enum(["single", "multiple", "answer"]),
            question: bilingual,
            code: z.string().min(1).optional(),
            run: z.boolean().default(false),
            options: z.array(z.object({ text: optionText, correct: z.boolean().default(false) }).strict()).default([]),
            /** kind: answer — accepted answers, compared after trimming, case-insensitively. */
            answers: z.array(z.string().trim().min(1)).default([]),
            explain: bilingual,
          })
          .strict()
          .superRefine((q, ctx) => {
            const correct = q.options.filter((o) => o.correct).length;
            const issue = (message: string) => ctx.addIssue({ code: "custom", message });
            if (q.kind === "answer" && (q.answers.length === 0 || q.options.length > 0)) issue("kind: answer needs answers and no options");
            if (q.kind !== "answer" && (q.options.length < 2 || q.answers.length > 0)) issue(`kind: ${q.kind} needs at least 2 options and no answers`);
            if (q.kind === "single" && correct !== 1) issue("kind: single needs exactly one correct option");
            if (q.kind === "multiple" && correct < 1) issue("kind: multiple needs at least one correct option");
            if (q.run && !q.code) issue("run: true needs code");
            if (q.run && q.kind === "multiple") issue("run: true needs one expected output (single or answer)");
          }),
      )
      .min(1),
  })
  .strict();


/** "lines" in YAML, `{ kind: "lines" }` after parsing (the Judge's Comparator; a custom one gets checker.ts in G3-08). */
const comparator = z.union([
  z.enum(["lines", "exact", "tokens", "custom"]).transform((kind) => ({ kind })),
  z.object({ kind: z.literal("float"), absolute: z.number().nonnegative(), relative: z.number().nonnegative() }).strict(),
]);

const complexityClass = z.enum(COMPLEXITY_CLASSES);

export const taskSchema = z
  .object({
    /** stdin/stdout program; function called by a hidden harness (hidden/); embedded (checked through peripherals, Gate 6). */
    kind: z.enum(["stdin", "function", "embedded"]),
    language: z.enum(["c", "cpp"]).default("c"),
    std: z
      .object({ default: standard, allowed: z.array(standard).min(1) })
      .strict()
      .refine((s) => s.allowed.includes(s.default), { message: "std.default must be one of std.allowed", path: ["default"] }),
    optimization: z.enum(["O0", "O1", "O2", "O3", "Os"]).default("O1"),
    limits: z
      .object({
        work: z.number().positive(),
        memoryBytes: z.number().int().positive(),
        outputBytes: z.number().int().positive(),
        wallMs: z.number().int().positive(),
      })
      .strict()
      .partial()
      .default({})
      .transform((limits) => ({ ...DEFAULT_LIMITS, ...limits })),
    /** How output is compared (src/judge/compare.ts); "custom" needs checker.ts next to task.yaml. */
    comparator: comparator.default({ kind: "lines" }),
    difficulty: z.number().int().min(1).max(3),
    /** Embedded tasks: the firmware runs forever; using up `limits.work` (cycles) is its normal end. */
    forever: z.boolean().default(false),
    tags: z.array(z.string().regex(/^[a-z0-9-]+$/)).default([]),
    /** Extra practice: not required to complete the topic (redesign §2). */
    optional: z.boolean().default(false),
    /** Files the learner edits: starting content in starter/, the reference in reference/ (task files: hidden/, provided/). */
    files: z.array(z.string().regex(/^[A-Za-z0-9][A-Za-z0-9_.-]*(\/[A-Za-z0-9][A-Za-z0-9_.-]*)*$/)).min(1),
    /** Complexity graded on generator sizes: required on wasm levels, absent elsewhere (gen.ts produces the inputs). */
    complexity: z
      .object({
        sizes: z
          .array(z.number().int().positive())
          .min(5, "at least 5 sizes (src/judge/complexity.ts)")
          .refine((sizes) => new Set(sizes).size === sizes.length, "sizes must be distinct"),
        time: complexityClass,
        memory: complexityClass,
      })
      .strict()
      .optional(),
  })
  .strict()
  .superRefine((task, ctx) => {
    const stds: readonly string[] = task.language === "c" ? C_STANDARDS : CPP_STANDARDS;
    for (const [i, s] of task.std.allowed.entries()) {
      if (!stds.includes(s)) ctx.addIssue({ code: "custom", path: ["std", "allowed", i], message: `${s} is not a ${task.language} standard` });
    }
    if (task.kind === "embedded" && task.complexity) ctx.addIssue({ code: "custom", path: ["complexity"], message: "embedded tasks are not graded on complexity" });
    if (task.kind !== "embedded" && task.forever) ctx.addIssue({ code: "custom", path: ["forever"], message: "only embedded tasks run forever" });
  });

export const statementSchema = z.object({ title: z.string().trim().min(1), content: z.string().trim().min(1) }).strict();

/** Exactly three hints (FR-HNT-1), each a `## ` section: direction → key idea → near-solution. */
export const hintsSchema = z
  .object({ content: z.string() })
  .strict()
  .transform((doc, ctx) => {
    const [before = "", ...parts] = doc.content.split(/^## /m);
    if (before.trim()) {
      ctx.addIssue({ code: "custom", path: ["content"], message: 'text before the first "## " section would never be shown' });
      return z.NEVER;
    }
    const sections = parts.map((s) => {
      const [title = "", ...body] = s.split("\n");
      return { title: title.trim(), body: body.join("\n").trim() };
    });
    if (sections.length !== 3 || sections.some((s) => !s.title || !s.body)) {
      ctx.addIssue({ code: "custom", path: ["content"], message: `expected exactly 3 "## " sections with text, found ${sections.length}` });
      return z.NEVER;
    }
    return { hints: sections };
  });

export const solutionNoteSchema = z.object({ content: z.string().trim().min(1) }).strict();

/** Checks that a pattern is a valid regular expression. */
const regex = z.string().refine((pattern) => {
  try {
    new RegExp(pattern);
    return true;
  } catch {
    return false;
  }
}, "not a valid regular expression");

export const errorExplanationsSchema = z
  .object({
    entries: z
      .array(
        z
          .object({
            id: z.string().regex(/^[a-z0-9-]+$/),
            /** Matched against the compiler's message (the part after "error: " / "warning: "). */
            pattern: regex,
            /** Optional: the warning option that must also match, e.g. "-Wunused-variable". */
            flag: z.string().regex(/^-W[a-z0-9-=]+$/).optional(),
            title: bilingual,
            explanation: bilingual,
          })
          .strict(),
      )
      .min(1),
  })
  .strict();

export const referenceSchema = z
  .object({
    /** The header the entries come from ("stdio.h"), or "keywords". */
    header: z.string().regex(/^([a-z0-9_/]+\.h|[a-z_]+|keywords)$/),
    language: z.enum(["c", "cpp"]).default("c"),
    entries: z
      .array(
        z
          .object({
            name: z.string().regex(/^[A-Za-z_][A-Za-z0-9_:]*$/),
            kind: z.enum(["function", "macro", "type", "constant", "keyword"]),
            signature: z.string().optional(),
            standard: standard.optional(),
            summary: bilingual,
          })
          .strict(),
      )
      .min(1),
  })
  .strict();
