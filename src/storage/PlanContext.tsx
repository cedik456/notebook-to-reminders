import { createContext, PropsWithChildren, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { DailyPlan, TaskItem } from "../types/plan";
import { loadPlans, savePlans } from "./planRepository";
import { isYesterday, sortNewestFirst, todayKey } from "../utils/date";

type PlanContextValue = {
  plans: DailyPlan[];
  todayPlan?: DailyPlan;
  isReady: boolean;
  streak: number;
  upsertPlan: (plan: DailyPlan) => Promise<void>;
  toggleTask: (planId: string, taskId: string) => Promise<void>;
  updateTaskNotification: (planId: string, taskId: string, patch: Partial<TaskItem>) => Promise<void>;
};

const PlanContext = createContext<PlanContextValue | undefined>(undefined);

export function PlanProvider({ children }: PropsWithChildren) {
  const [plans, setPlans] = useState<DailyPlan[]>([]);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    loadPlans()
      .then(setPlans)
      .finally(() => setIsReady(true));
  }, []);

  const persist = useCallback(async (nextPlans: DailyPlan[]) => {
    const sorted = sortNewestFirst(nextPlans);
    setPlans(sorted);
    await savePlans(sorted);
  }, []);

  const upsertPlan = useCallback(
    async (plan: DailyPlan) => {
      const nextPlans = [plan, ...plans.filter((item) => item.id !== plan.id && item.date !== plan.date)];
      await persist(nextPlans);
    },
    [persist, plans]
  );

  const toggleTask = useCallback(
    async (planId: string, taskId: string) => {
      const now = new Date().toISOString();
      const nextPlans = plans.map((plan) => {
        if (plan.id !== planId) {
          return plan;
        }

        return {
          ...plan,
          updatedAt: now,
          tasks: plan.tasks.map((task) =>
            task.id === taskId ? { ...task, completed: !task.completed, updatedAt: now } : task
          )
        };
      });

      await persist(nextPlans);
    },
    [persist, plans]
  );

  const updateTaskNotification = useCallback(
    async (planId: string, taskId: string, patch: Partial<TaskItem>) => {
      const now = new Date().toISOString();
      const nextPlans = plans.map((plan) => {
        if (plan.id !== planId) {
          return plan;
        }

        return {
          ...plan,
          updatedAt: now,
          tasks: plan.tasks.map((task) => (task.id === taskId ? { ...task, ...patch, updatedAt: now } : task))
        };
      });

      await persist(nextPlans);
    },
    [persist, plans]
  );

  const todayPlan = plans.find((plan) => plan.date === todayKey());
  const streak = useMemo(() => calculateStreak(plans), [plans]);

  const value = useMemo(
    () => ({ plans, todayPlan, isReady, streak, upsertPlan, toggleTask, updateTaskNotification }),
    [plans, todayPlan, isReady, streak, upsertPlan, toggleTask, updateTaskNotification]
  );

  return <PlanContext.Provider value={value}>{children}</PlanContext.Provider>;
}

export function usePlans() {
  const context = useContext(PlanContext);
  if (!context) {
    throw new Error("usePlans must be used inside PlanProvider");
  }

  return context;
}

function calculateStreak(plans: DailyPlan[]) {
  const uniqueDates = Array.from(new Set(plans.map((plan) => plan.date))).sort((a, b) => b.localeCompare(a));
  const today = todayKey();

  if (uniqueDates.length === 0 || uniqueDates[0] !== today) {
    return 0;
  }

  let streak = 1;
  for (let index = 1; index < uniqueDates.length; index += 1) {
    if (!isYesterday(uniqueDates[index], uniqueDates[index - 1])) {
      break;
    }

    streak += 1;
  }

  return streak;
}
