import AsyncStorage from "@react-native-async-storage/async-storage";
import { DailyPlan } from "../types/plan";
import { sortNewestFirst } from "../utils/date";

const PLANS_KEY = "notebook-reminder:plans";

export async function loadPlans() {
  const raw = await AsyncStorage.getItem(PLANS_KEY);
  if (!raw) {
    return [];
  }

  try {
    const plans = JSON.parse(raw) as DailyPlan[];
    return sortNewestFirst(plans);
  } catch {
    return [];
  }
}

export async function savePlans(plans: DailyPlan[]) {
  await AsyncStorage.setItem(PLANS_KEY, JSON.stringify(sortNewestFirst(plans)));
}
