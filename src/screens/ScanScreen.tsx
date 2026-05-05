import { useRouter } from "expo-router";
import { Image, RotateCcw, Zap } from "lucide-react-native";
import { useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { PrimaryButton } from "../components/PrimaryButton";
import { Screen } from "../components/Screen";
import { buildDraftTasks } from "../services/planFactory";
import { extractTasksFromMockScan } from "../services/mockOcrService";

export function ScanScreen() {
  const router = useRouter();
  const [isExtracting, setIsExtracting] = useState(false);

  async function handleExtract() {
    setIsExtracting(true);
    const rawTasks = await extractTasksFromMockScan();
    setIsExtracting(false);
    router.push({
      pathname: "/review-tasks",
      params: { tasks: JSON.stringify(buildDraftTasks(rawTasks)) },
    });
  }

  return (
    <Screen scroll={false}>
      <View className="flex-1 -m-page bg-app-camera p-page">
        <View className="flex-row items-center justify-between h-14">
          <Text className="text-4xl leading-9 text-white">‹</Text>
          <Text className="text-sm font-extrabold text-white">
            Scan notebooks
          </Text>
          <Zap size={18} color="#FFFFFF" />
        </View>

        <View className="self-stretch justify-center flex-1 mt-5 rounded-sm max-h-paper-preview bg-app-paper px-9 py-7">
          <Text className="mb-2.5 font-handwriting text-2xl italic text-app-paper-ink">
            Today's Plan
          </Text>
          {[
            "Buy milk",
            "Email Maya",
            "Call plumber",
            "Read 20 pages",
            "Pay electricity bill",
            "Workout 30 min",
            "Water plants",
            "Plan tomorrow",
          ].map((task) => (
            <Text
              key={task}
              className="text-xl italic leading-8 font-handwriting text-app-paper-ink"
            >
              • {task}
            </Text>
          ))}
          <View style={[styles.corner, styles.topLeft]} />
          <View style={[styles.corner, styles.topRight]} />
          <View style={[styles.corner, styles.bottomLeft]} />
          <View style={[styles.corner, styles.bottomRight]} />
        </View>

        <View className="flex-row items-center justify-around h-28">
          <Pressable className="items-center justify-center rounded-full h-11 w-11 bg-white/10">
            <Image size={22} color="#FFFFFF" />
          </Pressable>
          <View className="items-center justify-center w-20 h-20 border-4 border-white rounded-full">
            <View className="bg-white rounded-full h-14 w-14" />
          </View>
          <Pressable className="items-center justify-center rounded-full h-11 w-11 bg-white/10">
            <RotateCcw size={22} color="#FFFFFF" />
          </Pressable>
        </View>

        <PrimaryButton
          onPress={handleExtract}
          disabled={isExtracting}
          style={{ marginBottom: 12 }}
        >
          {isExtracting ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            "Extract tasks"
          )}
        </PrimaryButton>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  corner: {
    position: "absolute",
    width: 42,
    height: 42,
    borderColor: "#FFFFFF",
  },
  topLeft: {
    top: -10,
    left: -10,
    borderTopWidth: 3,
    borderLeftWidth: 3,
    borderTopLeftRadius: 10,
  },
  topRight: {
    top: -10,
    right: -10,
    borderTopWidth: 3,
    borderRightWidth: 3,
    borderTopRightRadius: 10,
  },
  bottomLeft: {
    bottom: -10,
    left: -10,
    borderBottomWidth: 3,
    borderLeftWidth: 3,
    borderBottomLeftRadius: 10,
  },
  bottomRight: {
    bottom: -10,
    right: -10,
    borderBottomWidth: 3,
    borderRightWidth: 3,
    borderBottomRightRadius: 10,
  },
});
