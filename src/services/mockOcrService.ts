export async function extractTasksFromMockScan() {
  await new Promise((resolve) => setTimeout(resolve, 450));

  return [
    "Buy milk",
    "Email Maya",
    "Call plumber",
    "Read 20 pages",
    "Pay electricity bill",
    "Workout 30 min",
    "Water plants",
    "Plan tomorrow"
  ];
}
