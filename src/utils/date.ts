const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric"
});

const longDateFormatter = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  month: "short",
  day: "numeric"
});

export function todayKey(date = new Date()) {
  return date.toISOString().slice(0, 10);
}

export function displayDate(dateKey: string) {
  return dateFormatter.format(new Date(`${dateKey}T12:00:00`));
}

export function displayLongDate(dateKey: string) {
  return longDateFormatter.format(new Date(`${dateKey}T12:00:00`));
}

export function isYesterday(previousDateKey: string, nextDateKey: string) {
  const previous = new Date(`${previousDateKey}T12:00:00`);
  const next = new Date(`${nextDateKey}T12:00:00`);
  const diff = next.getTime() - previous.getTime();
  return diff === 24 * 60 * 60 * 1000;
}

export function sortNewestFirst<T extends { date: string }>(items: T[]) {
  return [...items].sort((a, b) => b.date.localeCompare(a.date));
}
