import { useLocalSearchParams, useRouter } from "expo-router";
import { Plus, Sparkles } from "lucide-react-native";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { PrimaryButton } from "../components/PrimaryButton";
import { Screen } from "../components/Screen";
import { TaskRow } from "../components/TaskRow";
import { suggestReminderTimes } from "../services/reminderSuggestionService";
import { DraftTask } from "../types/plan";
import { colors } from "../theme";
import { createId } from "../utils/id";

export function ReviewTasksScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ tasks?: string }>();
  const [tasks, setTasks] = useState<DraftTask[]>(() => parseTasks(params.tasks));

  function updateTask(id: string, title: string) {
    setTasks((current) =>
      current.map((task) =>
        task.id === id
          ? {
              ...task,
              title,
              suggestedTimes: suggestReminderTimes(title),
              selectedReminderTime: suggestReminderTimes(title)[0]
            }
          : task
      )
    );
  }

  function deleteTask(id: string) {
    setTasks((current) => current.filter((task) => task.id !== id));
  }

  function addTask() {
    const suggestedTimes = suggestReminderTimes("New task");
    setTasks((current) => [
      ...current,
      {
        id: createId("draft"),
        title: "New task",
        originalText: "New task",
        suggestedTimes,
        selectedReminderTime: suggestedTimes[0]
      }
    ]);
  }

  function moveTask(id: string, direction: -1 | 1) {
    setTasks((current) => {
      const index = current.findIndex((task) => task.id === id);
      const nextIndex = index + direction;

      if (index < 0 || nextIndex < 0 || nextIndex >= current.length) {
        return current;
      }

      const next = [...current];
      const [item] = next.splice(index, 1);
      next.splice(nextIndex, 0, item);
      return next;
    });
  }

  return (
    <Screen>
      <View style={styles.headerIcon}>
        <Sparkles size={28} color={colors.primary} />
      </View>
      <Text style={styles.title}>AI cleaned your plan</Text>
      <Text style={styles.subtitle}>We cleaned it up and made it easy to act on.</Text>

      <View style={styles.list}>
        {tasks.map((task, index) => (
          <View key={task.id} style={styles.rowWrap}>
            <TaskRow title={task.title} editable onChangeTitle={(title) => updateTask(task.id, title)} onDelete={() => deleteTask(task.id)} />
            <View style={styles.reorder}>
              <Pressable disabled={index === 0} onPress={() => moveTask(task.id, -1)} style={styles.reorderButton}>
                <Text style={[styles.reorderText, index === 0 && styles.disabledText]}>Up</Text>
              </Pressable>
              <Pressable disabled={index === tasks.length - 1} onPress={() => moveTask(task.id, 1)} style={styles.reorderButton}>
                <Text style={[styles.reorderText, index === tasks.length - 1 && styles.disabledText]}>Down</Text>
              </Pressable>
            </View>
          </View>
        ))}
      </View>

      <Pressable onPress={addTask} style={styles.addButton}>
        <Plus size={17} color={colors.primary} />
        <Text style={styles.addText}>Add task</Text>
      </Pressable>

      <PrimaryButton
        disabled={tasks.length === 0}
        onPress={() =>
          router.push({
            pathname: "/reminder-setup",
            params: { tasks: JSON.stringify(tasks) }
          })
        }
      >
        Set reminders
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
    marginBottom: 8
  },
  rowWrap: {
    marginBottom: 4
  },
  reorder: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 8,
    marginBottom: 4
  },
  reorderButton: {
    paddingHorizontal: 10,
    paddingVertical: 4
  },
  reorderText: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: "800"
  },
  disabledText: {
    color: "#C6CDD7"
  },
  addButton: {
    height: 42,
    flexDirection: "row",
    gap: 7,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14
  },
  addText: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: "900"
  }
});
