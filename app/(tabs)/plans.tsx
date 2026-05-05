import { CalendarDays } from "lucide-react-native";
import { Text, View } from "react-native";
import { Screen } from "../../src/components/Screen";
import { usePlans } from "../../src/storage/PlanContext";
import { colors } from "../../src/theme";
import { displayLongDate } from "../../src/utils/date";

export default function PlansRoute() {
  const { plans } = usePlans();

  return (
    <Screen>
      <Text className="text-3xl font-black text-app-ink">Plans</Text>
      <Text className="mb-5 mt-1.5 text-sm text-app-muted">
        Your paper plans, saved locally on this device.
      </Text>

      {plans.length === 0 ? (
        <View className="items-center justify-center p-6 min-h-56 rounded-app bg-app-surface shadow-soft">
          <CalendarDays size={28} color={colors.muted} />
          <Text className="mt-3 text-lg font-black text-app-ink">
            No saved plans
          </Text>
          <Text className="mt-1.5 text-center leading-5 text-app-muted">
            Scanned plans will appear here as a simple history.
          </Text>
        </View>
      ) : (
        <View className="gap-3">
          {plans.map((plan) => {
            const completed = plan.tasks.filter(
              (task) => task.completed,
            ).length;
            const scheduled = plan.tasks.filter(
              (task) => task.reminderStatus === "scheduled",
            ).length;

            return (
              <View
                key={plan.id}
                className="flex-row items-center justify-between p-4 min-h-20 rounded-2xl bg-app-surface shadow-soft"
              >
                <View>
                  <Text className="text-base font-black text-app-ink">
                    {displayLongDate(plan.date)}
                  </Text>
                  <Text className="mt-1.5 text-xs font-bold text-app-muted">
                    {plan.tasks.length} tasks • {scheduled} reminders
                  </Text>
                </View>
                <View className="items-center justify-center rounded-full h-9 min-w-12 bg-app-primary-soft">
                  <Text className="text-sm font-black text-app-primary">
                    {completed}/{plan.tasks.length}
                  </Text>
                </View>
              </View>
            );
          })}
        </View>
      )}
    </Screen>
  );
}
