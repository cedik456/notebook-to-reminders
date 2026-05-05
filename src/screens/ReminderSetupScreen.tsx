import { useLocalSearchParams, useRouter } from "expo-router";
import { Clock } from "lucide-react-native";
import { useState } from "react";
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";
import { PrimaryButton } from "../components/PrimaryButton";
import { Screen } from "../components/Screen";
import { draftToTask } from "../services/planFactory";
import { scheduleTaskNotification } from "../services/notificationService";
import { usePlans } from "../storage/PlanContext";
import { colors, shadow } from "../theme";
import { DraftTask, TaskItem } from "../types/plan";
import { todayKey } from "../utils/date";
import { createId } from "../utils/id";

const customTimes = ["7:30 AM", "10:30 AM", "2:30 PM", "5:30 PM", "8:30 PM"];

export function ReminderSetupScreen() {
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
      <View style={styles.headerIcon}>
        <Clock size={28} color={colors.text} />
      </View>
      <Text style={styles.title}>Reminder times</Text>
      <Text style={styles.subtitle}>AI suggested times. You can adjust any time.</Text>

      <View style={styles.list}>
        {tasks.map((task) => (
          <View key={task.id} style={styles.card}>
            <Text numberOfLines={1} style={styles.taskTitle}>
              {task.title}
            </Text>
            <View style={styles.chips}>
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
    <Pressable onPress={onPress} style={[styles.chip, selected && styles.selectedChip]}>
      <Text style={[styles.chipText, selected && styles.selectedChipText]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  headerIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.softBlue,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    marginTop: 10
  },
  title: {
    marginTop: 16,
    color: colors.text,
    fontSize: 20,
    fontWeight: "900",
    textAlign: "center"
  },
  subtitle: {
    marginTop: 5,
    color: colors.muted,
    fontSize: 13,
    textAlign: "center",
    marginBottom: 18
  },
  list: {
    gap: 10,
    marginBottom: 18
  },
  card: {
    borderRadius: 12,
    backgroundColor: colors.surface,
    padding: 12,
    ...shadow
  },
  taskTitle: {
    color: colors.text,
    fontSize: 13,
    fontWeight: "900",
    marginBottom: 8
  },
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 7
  },
  chip: {
    minHeight: 32,
    paddingHorizontal: 11,
    borderRadius: 8,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
    justifyContent: "center"
  },
  selectedChip: {
    backgroundColor: colors.primary
  },
  chipText: {
    color: colors.text,
    fontSize: 12,
    fontWeight: "800"
  },
  selectedChipText: {
    color: "#FFFFFF"
  }
});
