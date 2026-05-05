export function suggestReminderTimes(taskTitle: string) {
  const text = taskTitle.toLowerCase();

  if (text.includes("email") || text.includes("call")) {
    return ["9:00 AM", "1:00 PM", "6:00 PM"];
  }

  if (text.includes("buy") || text.includes("pay") || text.includes("bill")) {
    return ["1:00 PM", "6:00 PM", "7:00 PM"];
  }

  if (text.includes("read") || text.includes("workout")) {
    return ["6:00 PM", "8:00 PM", "9:00 PM"];
  }

  if (text.includes("tomorrow") || text.includes("plan")) {
    return ["8:00 PM", "9:00 PM", "10:00 PM"];
  }

  return ["9:00 AM", "1:00 PM", "6:00 PM"];
}
