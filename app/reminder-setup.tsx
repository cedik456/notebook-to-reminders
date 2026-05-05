import { useLocalSearchParams, useRouter } from "expo-router";
import { Clock } from "lucide-react-native";
import { useState } from "react";
import { Alert, Pressable, Text, View } from "react-native";
import { PrimaryButton } from "../src/components/PrimaryButton";
import { Screen } from "../src/components/Screen";
import { draftToTask } from "../src/services/planFactory";
import { scheduleTaskNotification } from "../src/services/notificationService";
import { usePlans } from "../src/storage/PlanContext";
import { colors } from "../src/theme";
import { DraftTask, TaskItem } from "../src/types/plan";
import { todayKey } from "../src/utils/date";
import { createId } from "../src/utils/id";

const customTimes = ["7:30 AM", "10:30 AM", "2:30 PM", "5:30 PM", "8:30 PM"];

export default function ReminderSetupRoute() {
  const router = useRouter();
  const params = useLocalSearchParams<{ tasks?: string }>();
  const [tasks, setTasks] = useState<DraftTask[]>(() => parseTasks(params.tasks));
  const [isSaving, setIsSaving] = useState(false);
  const { upsertPlan } = usePlans();

  function selectTime(taskId: string, time: string) {
    setTasks((current) => current.map((task) => (task.id === taskId ? { ...task, selectedReminderTime: time } : task)));
  }

  function selectCustomTime(taskId: string) {
    const current = tasks.find((task) => task.id === taskId)?.selectedReminderTime;
    const currentIndex = customTimes.findIndex((time) => time === current);
    const nextTime = customTimes[(currentIndex + 1) % customTimes.length] ?? customTimes[0];
    selectTime(taskId, nextTime);
  }

  async function addReminders() {
    setIsSaving(true);
    const preparedTasks: TaskItem[] = [];

    for (const draft of tasks) {
      const task = draftToTask(draft);

      if (task.selectedReminderTime) {
        try {
          const result = await scheduleTaskNotification(task.title, task.selectedReminderTime);
          task.reminderStatus = result.status;
          task.notificationId = result.notificationId;
        } catch {
          task.reminderStatus = "failed";
        }
      }

      preparedTasks.push(task);
    }

    const now = new Date().toISOString();
    await upsertPlan({
      id: createId("plan"),
      date: todayKey(),
      source: "mock-scan",
      tasks: preparedTasks,
      createdAt: now,
      updatedAt: now
    });

    setIsSaving(false);
    Alert.alert("Reminders added", "Today's handwritten plan is now saved on your phone.");
    router.replace("/");
  }

  return (
    <Screen>
      <View className="mt-2.5 h-14 w-14 items-center justify-center self-center rounded-full bg-app-primary-soft">
        <Clock size={28} color={colors.text} />
      </View>
      <Text className="mt-4 text-center text-xl font-black text-app-ink">Reminder times</Text>
      <Text className="mb-5 mt-1 text-center text-sm text-app-muted">AI suggested times. You can adjust any time.</Text>

      <View className="mb-5 gap-2.5">
        {tasks.map((task) => (
          <View key={task.id} className="rounded-xl bg-app-surface p-3 shadow-soft">
            <Text numberOfLines={1} className="mb-2 text-sm font-black text-app-ink">
              {task.title}
            </Text>
            <View className="flex-row flex-wrap gap-2">
              {task.suggestedTimes.map((time) => (
                <TimeChip key={time} label={time} selected={task.selectedReminderTime === time} onPress={() => selectTime(task.id, time)} />
              ))}
              <TimeChip label="Custom" selected={customTimes.includes(task.selectedReminderTime ?? "")} onPress={() => selectCustomTime(task.id)} />
            </View>
          </View>
        ))}
      </View>

      <PrimaryButton onPress={addReminders} disabled={isSaving}>
        {isSaving ? "Adding reminders..." : "Add reminders"}
      </PrimaryButton>
    </Screen>
  );
}

function parseTasks(value?: string) {
  if (!value) {
    return [];
  }

  try {
    return JSON.parse(value) as DraftTask[];
  } catch {
    return [];
  }
}

function TimeChip({ label, selected, onPress }: { label: string; selected: boolean; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} className={`min-h-8 items-center justify-center rounded-lg px-3 ${selected ? "bg-app-primary" : "bg-neutral-100"}`}>
      <Text className={`text-xs font-extrabold ${selected ? "text-white" : "text-app-ink"}`}>{label}</Text>
    </Pressable>
  );
}
