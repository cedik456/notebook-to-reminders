import { Tabs } from "expo-router";
import { CalendarDays, Home, ScanLine } from "lucide-react-native";
import { ComponentType } from "react";
import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors } from "../../src/theme";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false
      }}
      tabBar={(props) => <FloatingTabBar {...props} />}
    >
      <Tabs.Screen name="index" options={{ title: "Today" }} />
      <Tabs.Screen name="scan" options={{ title: "Scan" }} />
      <Tabs.Screen name="plans" options={{ title: "Plans" }} />
    </Tabs>
  );
}

const tabMeta: Record<string, { label: string; icon: ComponentType<{ size: number; color: string; fill?: string }> }> = {
  index: { label: "Today", icon: Home },
  scan: { label: "Scan", icon: ScanLine },
  plans: { label: "Plans", icon: CalendarDays }
};

function FloatingTabBar({ state, descriptors, navigation }: any) {
  const insets = useSafeAreaInsets();

  return (
    <View
      pointerEvents="box-none"
      className="absolute left-0 right-0"
      style={{
        bottom: Math.max(insets.bottom, 10) + 8
      }}
    >
      <View className="mx-page h-nav flex-row items-center justify-around rounded-nav border border-black/5 bg-app-surface px-3 shadow-soft">
        {state.routes.map((route: any, index: number) => {
          const focused = state.index === index;
          const options = descriptors[route.key]?.options ?? {};
          const meta = tabMeta[route.name] ?? { label: options.title ?? route.name, icon: Home };
          const Icon = meta.icon;
          const isScan = route.name === "scan";
          const color = focused ? colors.primary : colors.muted;

          function onPress() {
            const event = navigation.emit({
              type: "tabPress",
              target: route.key,
              canPreventDefault: true
            });

            if (!focused && !event.defaultPrevented) {
              navigation.navigate(route.name, route.params);
            }
          }

          return (
            <Pressable
              key={route.key}
              accessibilityRole="button"
              accessibilityState={focused ? { selected: true } : {}}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              onPress={onPress}
              className="h-full flex-1 items-center justify-center"
            >
              <View
                className={`items-center justify-center ${
                  isScan
                    ? `-mt-2 h-11 w-11 rounded-full ${focused ? "bg-app-primary" : "bg-app-primary-soft"}`
                    : "h-icon-sm w-icon-sm rounded-full"
                }`}
              >
                <Icon size={isScan ? 22 : 21} color={isScan && focused ? "#FFFFFF" : color} fill={!isScan && focused ? color : "transparent"} />
              </View>
              <Text className={`mt-0.5 text-xs font-bold ${focused ? "text-app-primary" : "text-app-muted"}`}>{meta.label}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
