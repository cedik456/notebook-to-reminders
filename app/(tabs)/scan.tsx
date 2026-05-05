import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import { Image as ImageIcon, RotateCcw, Zap } from "lucide-react-native";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  Pressable,
  Text,
  View,
} from "react-native";
import { PrimaryButton } from "../../src/components/PrimaryButton";
import { Screen } from "../../src/components/Screen";
import { buildDraftTasks } from "../../src/services/planFactory";
import { extractTasksFromMockScan } from "../../src/services/mockOcrService";

export default function ScanRoute() {
  const router = useRouter();
  const [imageUri, setImageUri] = useState<string>();
  const [isExtracting, setIsExtracting] = useState(false);

  async function takePhoto() {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      Alert.alert(
        "Camera access needed",
        "Allow camera access to take a notebook photo.",
      );
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [3, 4],
      quality: 0.85,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0]?.uri);
    }
  }

  async function choosePhoto() {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert(
        "Photo access needed",
        "Allow photo access to choose a notebook image.",
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [3, 4],
      quality: 0.85,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0]?.uri);
    }
  }

  async function handleExtract() {
    if (!imageUri) {
      return;
    }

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
          <Pressable
            accessibilityRole="button"
            hitSlop={10}
            onPress={() => router.back()}
          >
            <Text className="text-4xl leading-9 text-white">‹</Text>
          </Pressable>
          <Text className="text-sm font-extrabold text-white">
            Scan notebook
          </Text>
          <Zap size={18} color="#FFFFFF" />
        </View>

        <View className="self-stretch justify-center flex-1 mt-5 overflow-hidden rounded-sm max-h-paper-preview bg-app-paper">
          {imageUri ? (
            <Image
              source={{ uri: imageUri }}
              className="h-full w-full"
              resizeMode="cover"
            />
          ) : (
            <View className="items-center px-9 py-7">
              <View className="mb-4 h-16 w-16 items-center justify-center rounded-full bg-white/70">
                <ImageIcon size={28} color="#334155" />
              </View>
              <Text className="text-center text-lg font-black text-app-paper-ink">
                Add a notebook photo
              </Text>
              <Text className="mt-2 text-center text-sm leading-5 text-app-muted">
                Take a fresh picture or choose one from your library.
              </Text>
            </View>
          )}
        </View>

        <View className="flex-row items-center justify-around h-28">
          <Pressable
            accessibilityRole="button"
            onPress={choosePhoto}
            className="items-center justify-center rounded-full h-11 w-11 bg-white/10"
          >
            <ImageIcon size={22} color="#FFFFFF" />
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={takePhoto}
            className="items-center justify-center w-20 h-20 border-4 border-white rounded-full"
          >
            <View className="bg-white rounded-full h-14 w-14" />
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={() => setImageUri(undefined)}
            disabled={!imageUri}
            className={`items-center justify-center rounded-full h-11 w-11 bg-white/10 ${
              imageUri ? "opacity-100" : "opacity-35"
            }`}
          >
            <RotateCcw size={22} color="#FFFFFF" />
          </Pressable>
        </View>

        <PrimaryButton
          onPress={handleExtract}
          disabled={!imageUri || isExtracting}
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
