import { useRouter } from "expo-router";
import { Bell, CalendarDays, ChevronRight, Flame, ScanLine } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { PrimaryButton } from "../components/PrimaryButton";
import { Screen } from "../components/Screen";
import { TaskRow } from "../components/TaskRow";
import { usePlans } from "../storage/PlanContext";
import { colors, shadow } from "../theme";
import { displayDate, todayKey } from "../utils/date";

export function TodayScreen() {
  const router = useRouter();
  const { todayPlan, streak, toggleTask } = usePlans();
  const dateKey = todayKey();

  return (
    <Screen>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Today's Plan</Text>
          <Text style={styles.date}>{displayDate(dateKey)}</Text>
        </View>
        <Pressable accessibilityRole="button" style={styles.bell}>
          <Bell size={19} color={colors.text} />
        </Pressable>
      </View>

      <View style={styles.scanCard}>
        <View style={styles.scanIcon}>
          <ScanLine size={42} color={colors.primary} />
        </View>
        <PrimaryButton onPress={() => router.push("/scan")}>Scan notebook</PrimaryButton>
        <Text style={styles.scanHint}>Snap a photo of your handwritten plan</Text>
      </View>

      <View style={styles.streakCard}>
        <View style={styles.streakIcon}>
          <Flame size={22} color="#F97316" fill="#FDBA74" />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.streakTitle}>{streak > 0 ? `${streak}-day streak` : "Start today's streak"}</Text>
          <Text style={styles.streakHint}>{streak > 0 ? "Keep it going!" : "Scan a plan to begin"}</Text>
        </View>
        <ChevronRight size={20} color="#C79236" />
      </View>

      <View style={styles.planCard}>
        {todayPlan ? (
          <>
            <View style={styles.cardHeader}>
              <Text style={styles.sectionTitle}>Imported tasks</Text>
              <Text style={styles.statusText}>
                {todayPlan.tasks.filter((task) => task.completed).length}/{todayPlan.tasks.length} done
              </Text>
            </View>
            {todayPlan.tasks.map((task) => (
              <TaskRow
                key={task.id}
                title={task.title}
                completed={task.completed}
                onToggle={() => toggleTask(todayPlan.id, task.id)}
              />
            ))}
          </>
        ) : (
          <View style={styles.empty}>
            <View style={styles.emptyIcon}>
              <CalendarDays size={24} color={colors.muted} />
            </View>
            <Text style={styles.emptyTitle}>No plan yet</Text>
            <Text style={styles.emptyText}>Ready to capture your plan and turn it into reminders.</Text>
          </View>
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 18
  },
  title: {
    fontSize: 30,
    color: colors.text,
    fontWeight: "900",
    letterSpacing: 0
  },
  date: {
    color: colors.muted,
    fontSize: 14,
    marginTop: 4
  },
  bell: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.surface,
    ...shadow
  },
  scanCard: {
    borderRadius: 18,
    backgroundColor: colors.softBlue,
    padding: 28,
    alignItems: "center",
    marginBottom: 14
  },
  scanIcon: {
    width: 78,
    height: 78,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8
  },
  scanHint: {
    marginTop: 12,
    color: colors.muted,
    fontSize: 12
  },
  streakCard: {
    minHeight: 68,
    borderRadius: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 16,
    backgroundColor: colors.warm,
    marginBottom: 14
  },
  streakIcon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center"
  },
  streakTitle: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "900"
  },
  streakHint: {
    color: colors.warmText,
    fontSize: 12,
    marginTop: 2
  },
  planCard: {
    borderRadius: 18,
    backgroundColor: colors.surface,
    padding: 16,
    minHeight: 190,
    ...shadow
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 17,
    fontWeight: "900"
  },
  statusText: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: "700"
  },
  empty: {
    minHeight: 170,
    alignItems: "center",
    justifyContent: "center"
  },
  emptyIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12
  },
  emptyTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "900"
  },
  emptyText: {
    color: colors.muted,
    textAlign: "center",
    marginTop: 6,
    maxWidth: 220,
    fontSize: 12,
    lineHeight: 17
  }
});
