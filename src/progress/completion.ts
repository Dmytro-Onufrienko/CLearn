/**
 * When a topic counts as done (redesign §2): its theory is done ("check yourself" passed, or read to the end when it
 * has no questions) and every required task is solved. Shared by the course tree, the overview and the warning.
 */
import type { TopicSummary } from "../content/course";
import type { Progress } from "./store";

type Topic = Pick<TopicSummary, "id" | "tasks">;

export const theoryDone = (p: Progress, topic: Pick<TopicSummary, "id">) => p.read[topic.id] === true;

/** Required tasks not solved yet. */
export const missingTasks = (p: Progress, topic: Topic) => topic.tasks.filter((t) => !t.optional && !p.solved[t.id]);

export const topicDone = (p: Progress, topic: Topic) => theoryDone(p, topic) && missingTasks(p, topic).length === 0;
