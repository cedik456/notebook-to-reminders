import "react-native-gesture-handler";
import "../global.css";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { PlanProvider } from "../src/storage/PlanContext";
import { colors } from "../src/theme";

export default function RootLayout() {
  return (
    <PlanProvider>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="review-tasks" />
        <Stack.Screen name="reminder-setup" />
      </Stack>
    </PlanProvider>
  );
}
