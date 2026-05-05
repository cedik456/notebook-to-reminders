import { cleanTaskText } from "./taskCleanupService";
import { suggestReminderTimes } from "./reminderSuggestionService";
import { createId } from "../utils/id";
import { DraftTask, TaskItem } from "../types/plan";

export function buildDraftTasks(rawTasks: string[]): DraftTask[] {
  return rawTasks.map((rawTask) => {
    const title = cleanTaskText(rawTask);
    const suggestedTimes = suggestReminderTimes(title);

    return {
      id: createId("draft"),
      title,
      originalText: rawTask,
      suggestedTimes,
      selectedReminderTime: suggestedTimes[0]
    };
  });
}

export function draftToTask(draft: DraftTask): TaskItem {
  const now = new Date().toISOString();

  return {
    id: draft.id.replace("draft", "task"),
    title: draft.title,
    originalText: draft.originalText,
    completed: false,
    suggestedTimes: draft.suggestedTimes,
    selectedReminderTime: draft.selectedReminderTime,
    reminderStatus: "not-set",
    createdAt: now,
    updatedAt: now
  };
}
