import { CalendarDays } from "lucide-react-native";
import { StyleSheet, Text, View } from "react-native";
import { Screen } from "../components/Screen";
import { usePlans } from "../storage/PlanContext";
import { colors, shadow } from "../theme";
import { displayLongDate } from "../utils/date";

export function PlansScreen() {
  const { plans } = usePlans();

  return (
    <Screen>
      <Text style={styles.title}>Plans</Text>
      <Text style={styles.subtitle}>Your paper plans, saved locally on this device.</Text>

      {plans.length === 0 ? (
        <View style={styles.empty}>
          <CalendarDays size={28} color={colors.muted} />
          <Text style={styles.emptyTitle}>No saved plans</Text>
          <Text style={styles.emptyText}>Scanned plans will appear here as a simple history.</Text>
        </View>
      ) : (
        <View style={styles.list}>
          {plans.map((plan) => {
            const completed = plan.tasks.filter((task) => task.completed).length;
            const scheduled = plan.tasks.filter((task) => task.reminderStatus === "scheduled").length;

            return (
              <View key={plan.id} style={styles.card}>
                <View>
                  <Text style={styles.planDate}>{displayLongDate(plan.date)}</Text>
                  <Text style={styles.meta}>
                    {plan.tasks.length} tasks • {scheduled} reminders
                  </Text>
                </View>
                <View style={styles.count}>
                  <Text style={styles.countText}>{completed}/{plan.tasks.length}</Text>
                </View>
              </View>
            );
          })}
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    color: colors.text,
    fontSize: 30,
    fontWeight: "900"
  },
  subtitle: {
    color: colors.muted,
    fontSize: 13,
    marginTop: 5,
    marginBottom: 18
  },
  list: {
    gap: 12
  },
  card: {
    minHeight: 74,
    borderRadius: 16,
    backgroundColor: colors.surface,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    ...shadow
  },
  planDate: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "900"
  },
  meta: {
    color: colors.muted,
    marginTop: 5,
    fontSize: 12,
    fontWeight: "700"
  },
  count: {
    minWidth: 48,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.softBlue,
    alignItems: "center",
    justifyContent: "center"
  },
  countText: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: "900"
  },
  empty: {
    minHeight: 220,
    borderRadius: 18,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    ...shadow
  },
  emptyTitle: {
    color: colors.text,
    fontSize: 17,
    fontWeight: "900",
    marginTop: 12
  },
  emptyText: {
    color: colors.muted,
    textAlign: "center",
    marginTop: 6,
    lineHeight: 18
  }
});
