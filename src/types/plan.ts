export type ReminderStatus = "not-set" | "scheduled" | "permission-denied" | "failed";

export type TaskItem = {
  id: string;
  title: string;
  originalText: string;
  completed: boolean;
  suggestedTimes: string[];
  selectedReminderTime?: string;
  notificationId?: string;
  reminderStatus: ReminderStatus;
  createdAt: string;
  updatedAt: string;
};

export type DailyPlan = {
  id: string;
  date: string;
  tasks: TaskItem[];
  source: "mock-scan" | "manual" | "ocr";
  createdAt: string;
  updatedAt: string;
};

export type DraftTask = {
  id: string;
  title: string;
  originalText: string;
  suggestedTimes: string[];
  selectedReminderTime?: string;
};
