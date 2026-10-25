"use client";

/**
 * The learner's progress, kept in this browser (no database, plan §2.5, §3.6): read topics, solved tasks, revealed
 * hints, drafts, submissions, last page. Components read it through `useProgress` and change it through the
 * functions below; export/import move it between browsers as one JSON file (FR-PRG-4).
 */
import { useSyncExternalStore } from "react";

export type Submission = {
  at: string;
  verdict: string;
  std: string;
  files: Record<string, string>;
  time?: string | null;
  memory?: string | null;
  memoryBytes?: number;
};

export type Progress = {
  /** Topics whose theory is done: "check yourself" passed, or read to the end when there are no questions. */
  read: Record<string, true>;
  /** Best result of a topic's questions, percent (a test or exam passes at TEST_PASS_PERCENT). */
  quiz: Record<string, number>;
  solved: Record<string, true>;
  hints: Record<string, number>;
  drafts: Record<string, Record<string, string>>;
  submissions: Record<string, Submission[]>;
  lastPage: string | null;
};

const KEY = "clearn:progress";
const VERSION = 1;
const MAX_SUBMISSIONS = 20;
const empty = (): Progress => ({ read: {}, quiz: {}, solved: {}, hints: {}, drafts: {}, submissions: {}, lastPage: null });

let cache: Progress | null = null;
let available = true;
const listeners = new Set<() => void>();

function load(): Progress {
  if (cache) return cache;
  try {
    const raw = localStorage.getItem(KEY);
    cache = raw ? { ...empty(), ...(JSON.parse(raw) as { progress: Progress }).progress } : empty();
  } catch {
    available = false;
    cache = empty();
  }
  return cache;
}

function save(change: (p: Progress) => void) {
  const next = structuredClone(load());
  change(next);
  cache = next;
  try {
    localStorage.setItem(KEY, JSON.stringify({ version: VERSION, progress: next }));
  } catch {
    available = false;
  }
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null; // another tab changed it
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/** The progress right now, outside React (e.g. a state initializer); empty on the server. */
export const progressNow = (): Progress => (typeof window === "undefined" ? empty() : load());

const serverSnapshot = empty();
/** The whole progress (stable object between changes); empty on the server and before hydration. */
export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, load, () => serverSnapshot);
}

/** False when the browser refuses storage (private mode, disabled site data): progress then lasts one page view. */
export const storageAvailable = () => (load(), available);

export const setRead = (topic: string) => !load().read[topic] && save((p) => void (p.read[topic] = true));

/** Records a result of the topic's questions; `passed` marks its theory done. */
export const recordQuiz = (topic: string, percent: number, passed: boolean) =>
  save((p) => {
    p.quiz[topic] = Math.max(p.quiz[topic] ?? 0, percent);
    if (passed) p.read[topic] = true;
  });
export const markSolved = (task: string) => save((p) => void (p.solved[task] = true));
export const revealHint = (task: string) => save((p) => void (p.hints[task] = (p.hints[task] ?? 0) + 1));
export const saveDraft = (task: string, files: Record<string, string>) => save((p) => void (p.drafts[task] = files));
export const setLastPage = (path: string) => load().lastPage !== path && save((p) => void (p.lastPage = path));
export const addSubmission = (task: string, submission: Submission) =>
  save((p) => void (p.submissions[task] = [submission, ...(p.submissions[task] ?? [])].slice(0, MAX_SUBMISSIONS)));

/** The progress as a downloadable JSON text. */
export const exportProgress = () => JSON.stringify({ app: "clearn", version: VERSION, exported: new Date().toISOString(), progress: load() }, null, 2);

/**
 * Merges an exported file into this browser's progress: read/solved are united, more hints win, drafts of the file
 * win, submissions are merged by time. Throws on a file that is not a CLearn export.
 */
export function importProgress(text: string) {
  const file = JSON.parse(text) as { app?: string; version?: number; progress?: Partial<Progress> };
  if (file.app !== "clearn" || file.version !== VERSION || !file.progress) throw new Error("not a CLearn progress file");
  const incoming = { ...empty(), ...file.progress };
  save((p) => {
    Object.assign(p.read, incoming.read);
    for (const [topic, percent] of Object.entries(incoming.quiz)) p.quiz[topic] = Math.max(p.quiz[topic] ?? 0, percent);
    Object.assign(p.solved, incoming.solved);
    for (const [task, n] of Object.entries(incoming.hints)) p.hints[task] = Math.max(p.hints[task] ?? 0, n);
    Object.assign(p.drafts, incoming.drafts);
    for (const [task, list] of Object.entries(incoming.submissions)) {
      const merged = new Map([...(p.submissions[task] ?? []), ...list].map((s) => [s.at, s]));
      p.submissions[task] = [...merged.values()].sort((a, b) => b.at.localeCompare(a.at)).slice(0, MAX_SUBMISSIONS);
    }
    p.lastPage ??= incoming.lastPage;
  });
}
