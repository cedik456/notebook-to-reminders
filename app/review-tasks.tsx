import { useLocalSearchParams, useRouter } from "expo-router";
import { Plus, Sparkles } from "lucide-react-native";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { PrimaryButton } from "../src/components/PrimaryButton";
import { Screen } from "../src/components/Screen";
import { TaskRow } from "../src/components/TaskRow";
import { suggestReminderTimes } from "../src/services/reminderSuggestionService";
import { colors } from "../src/theme";
import { DraftTask } from "../src/types/plan";
import { createId } from "../src/utils/id";

export default function ReviewTasksRoute() {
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
      <View className="mt-2.5 h-14 w-14 items-center justify-center self-center rounded-full bg-app-primary-soft">
        <Sparkles size={28} color={colors.primary} />
      </View>
      <Text className="mt-4 text-center text-xl font-black text-app-ink">AI cleaned your plan</Text>
      <Text className="mb-5 mt-1 text-center text-sm text-app-muted">We cleaned it up and made it easy to act on.</Text>

      <View className="mb-2">
        {tasks.map((task, index) => (
          <View key={task.id} className="mb-1">
            <TaskRow title={task.title} editable onChangeTitle={(title) => updateTask(task.id, title)} onDelete={() => deleteTask(task.id)} />
            <View className="mb-1 flex-row justify-end gap-2">
              <Pressable disabled={index === 0} onPress={() => moveTask(task.id, -1)} className="px-2.5 py-1">
                <Text className={`text-xs font-extrabold ${index === 0 ? "text-slate-300" : "text-app-primary"}`}>Up</Text>
              </Pressable>
              <Pressable disabled={index === tasks.length - 1} onPress={() => moveTask(task.id, 1)} className="px-2.5 py-1">
                <Text className={`text-xs font-extrabold ${index === tasks.length - 1 ? "text-slate-300" : "text-app-primary"}`}>Down</Text>
              </Pressable>
            </View>
          </View>
        ))}
      </View>

      <Pressable onPress={addTask} className="mb-3.5 h-11 flex-row items-center justify-center gap-2">
        <Plus size={17} color={colors.primary} />
        <Text className="text-sm font-black text-app-primary">Add task</Text>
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
