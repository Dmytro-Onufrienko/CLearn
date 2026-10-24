/**
 * How the page tells the chat drawer what the learner is doing: the task workspace and the lesson code runners
 * publish the current code and the last result; "Ask AI" buttons open the drawer with a ready question.
 */
export type AiSnapshot = { code?: string; verdict?: string };

export const ASK_AI_EVENT = "clearn:ask-ai";
let snapshot: AiSnapshot = {};

export const setAiContext = (update: AiSnapshot) => void (snapshot = { ...snapshot, ...update });
export const aiContext = () => snapshot;
export const clearAiContext = () => void (snapshot = {});

export function askAi(question: string, update?: AiSnapshot) {
  if (update) setAiContext(update);
  window.dispatchEvent(new CustomEvent<string>(ASK_AI_EVENT, { detail: question }));
}
