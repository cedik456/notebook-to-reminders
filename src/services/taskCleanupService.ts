const cleanupMap: Record<string, string> = {
  "buy milk": "Buy milk",
  "email maya": "Email Maya",
  "call plumber": "Call plumber",
  "read 20 pages": "Read 20 pages",
  "pay electricity bill": "Pay electricity bill",
  "workout 30 min": "Workout 30 min",
  "water plants": "Water plants",
  "plan tomorrow": "Plan tomorrow"
};

export function cleanTaskText(text: string) {
  const normalized = text.trim().replace(/\s+/g, " ");
  const mapped = cleanupMap[normalized.toLowerCase()];

  if (mapped) {
    return mapped;
  }

  return normalized.charAt(0).toUpperCase() + normalized.slice(1);
}
