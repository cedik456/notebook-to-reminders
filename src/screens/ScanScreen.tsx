import { useRouter } from "expo-router";
import { Image, RotateCcw, Zap } from "lucide-react-native";
import { useState } from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";
import { PrimaryButton } from "../components/PrimaryButton";
import { Screen } from "../components/Screen";
import { buildDraftTasks } from "../services/planFactory";
import { extractTasksFromMockScan } from "../services/mockOcrService";
import { colors } from "../theme";

export function ScanScreen() {
  const router = useRouter();
  const [isExtracting, setIsExtracting] = useState(false);

  async function handleExtract() {
    setIsExtracting(true);
    const rawTasks = await extractTasksFromMockScan();
    setIsExtracting(false);
    router.push({
      pathname: "/review-tasks",
      params: { tasks: JSON.stringify(buildDraftTasks(rawTasks)) }
    });
  }

  return (
    <Screen scroll={false}>
      <View style={styles.camera}>
        <View style={styles.topBar}>
          <Text style={styles.back}>‹</Text>
          <Text style={styles.topTitle}>Scan notebook</Text>
          <Zap size={18} color="#FFFFFF" />
        </View>

        <View style={styles.paper}>
          <Text style={styles.paperTitle}>Today's Plan</Text>
          {["Buy milk", "Email Maya", "Call plumber", "Read 20 pages", "Pay electricity bill", "Workout 30 min", "Water plants", "Plan tomorrow"].map(
            (task) => (
              <Text key={task} style={styles.handwriting}>
                • {task}
              </Text>
            )
          )}
          <View style={[styles.corner, styles.topLeft]} />
          <View style={[styles.corner, styles.topRight]} />
          <View style={[styles.corner, styles.bottomLeft]} />
          <View style={[styles.corner, styles.bottomRight]} />
        </View>

        <View style={styles.controls}>
          <Pressable style={styles.smallControl}>
            <Image size={22} color="#FFFFFF" />
          </Pressable>
          <View style={styles.shutter}>
            <View style={styles.shutterInner} />
          </View>
          <Pressable style={styles.smallControl}>
            <RotateCcw size={22} color="#FFFFFF" />
          </Pressable>
        </View>

        <PrimaryButton onPress={handleExtract} disabled={isExtracting} style={styles.extractButton}>
          {isExtracting ? <ActivityIndicator color="#FFFFFF" /> : "Extract tasks"}
        </PrimaryButton>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  camera: {
    flex: 1,
    margin: -20,
    padding: 20,
    backgroundColor: colors.camera
  },
  topBar: {
    height: 56,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  back: {
    color: "#FFFFFF",
    fontSize: 34,
    lineHeight: 34
  },
  topTitle: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 15
  },
  paper: {
    flex: 1,
    maxHeight: 430,
    borderRadius: 4,
    backgroundColor: "#EFE4CF",
    paddingVertical: 28,
    paddingHorizontal: 36,
    alignSelf: "stretch",
    justifyContent: "center",
    marginTop: 18
  },
  paperTitle: {
    fontSize: 25,
    color: "#2B2924",
    fontWeight: "500",
    marginBottom: 10,
    fontStyle: "italic"
  },
  handwriting: {
    color: "#2B2924",
    fontSize: 20,
    lineHeight: 32,
    fontStyle: "italic"
  },
  corner: {
    position: "absolute",
    width: 42,
    height: 42,
    borderColor: "#FFFFFF"
  },
  topLeft: {
    top: -10,
    left: -10,
    borderTopWidth: 3,
    borderLeftWidth: 3,
    borderTopLeftRadius: 10
  },
  topRight: {
    top: -10,
    right: -10,
    borderTopWidth: 3,
    borderRightWidth: 3,
    borderTopRightRadius: 10
  },
  bottomLeft: {
    bottom: -10,
    left: -10,
    borderBottomWidth: 3,
    borderLeftWidth: 3,
    borderBottomLeftRadius: 10
  },
  bottomRight: {
    bottom: -10,
    right: -10,
    borderBottomWidth: 3,
    borderRightWidth: 3,
    borderBottomRightRadius: 10
  },
  controls: {
    height: 110,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around"
  },
  smallControl: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
    justifyContent: "center"
  },
  shutter: {
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 4,
    borderColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center"
  },
  shutterInner: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: "#FFFFFF"
  },
  extractButton: {
    marginBottom: 12
  }
});
