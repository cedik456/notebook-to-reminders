import { useRouter } from "expo-router";
import {
  Bell,
  CalendarDays,
  ChevronRight,
  Flame,
  ScanLine,
} from "lucide-react-native";
import { Pressable, Text, View, ScrollView } from "react-native";
import { PrimaryButton } from "../../src/components/PrimaryButton";
import { Screen } from "../../src/components/Screen";
import { TaskRow } from "../../src/components/TaskRow";
import { usePlans } from "../../src/storage/PlanContext";
import { colors } from "../../src/theme";
import { displayDate, todayKey } from "../../src/utils/date";

export default function TodayRoute() {
  const router = useRouter();
  const { todayPlan, streak, toggleTask } = usePlans();
  const dateKey = todayKey();

  return (
    <Screen scroll={false}>
      <View className="flex-row items-center justify-between mb-5">
        <View>
          <Text className="text-3xl font-black text-app-ink">Today's Plan</Text>
          <Text className="mt-1 text-sm text-app-muted">
            {displayDate(dateKey)}
          </Text>
        </View>
        <Pressable
          accessibilityRole="button"
          className="items-center justify-center rounded-full h-11 w-11 bg-app-surface shadow-soft"
        >
          <Bell size={19} color={colors.text} />
        </Pressable>
      </View>

      <View className="mb-3.5 items-center rounded-app bg-app-primary-soft p-7">
        <View className="items-center justify-center w-20 h-20 mb-2">
          <ScanLine size={42} color={colors.primary} />
        </View>
        <PrimaryButton onPress={() => router.push("/scan")}>
          Scan notebook
        </PrimaryButton>
        <Text className="mt-3 text-xs text-app-muted">
          Snap a photo of your handwritten plan
        </Text>
      </View>

      <View className="mb-3.5 min-h-nav flex-row items-center gap-3 rounded-2xl bg-app-warm p-4">
        <View className="items-center justify-center rounded-full h-9 w-9">
          <Flame size={22} color="#F97316" fill="#FDBA74" />
        </View>
        <View className="flex-1">
          <Text className="text-base font-black text-app-ink">
            {streak > 0 ? `${streak}-day streak` : "Start today's streak"}
          </Text>
          <Text className="mt-0.5 text-xs text-app-warm-ink">
            {streak > 0 ? "Keep it going!" : "Scan a plan to begin"}
          </Text>
        </View>
        <ChevronRight size={20} color="#C79236" />
      </View>

      <View className="p-4 max-h-96 min-h-100 rounded-app bg-app-surface shadow-soft">
        {todayPlan ? (
          <>
            <View className="mb-2.5 flex-row items-center justify-between">
              <Text className="text-lg font-black text-app-ink">
                Imported tasks
              </Text>
              <Text className="text-xs font-bold text-app-muted">
                {todayPlan.tasks.filter((task) => task.completed).length}/
                {todayPlan.tasks.length} done
              </Text>
            </View>
            <ScrollView className="flex-1">
              {todayPlan.tasks.map((task) => (
                <TaskRow
                  key={task.id}
                  title={task.title}
                  completed={task.completed}
                  onToggle={() => toggleTask(todayPlan.id, task.id)}
                />
              ))}
            </ScrollView>
          </>
        ) : (
          <View className="items-center justify-center min-h-44">
            <View className="items-center justify-center mb-3 rounded-full h-11 w-11 bg-neutral-100">
              <CalendarDays size={24} color={colors.muted} />
            </View>
            <Text className="text-base font-black text-app-ink">
              No plan yet
            </Text>
            <Text className="mt-1.5 max-w-56 text-center text-xs leading-4 text-app-muted">
              Ready to capture your plan and turn it into reminders.
            </Text>
          </View>
        )}
      </View>
    </Screen>
  );
}
