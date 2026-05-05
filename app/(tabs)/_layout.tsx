import { Tabs } from "expo-router";
import { CalendarDays, Home, ScanLine } from "lucide-react-native";
import { ComponentType } from "react";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors } from "../../src/theme";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
      }}
      tabBar={(props) => <FloatingTabBar {...props} />}
    >
      <Tabs.Screen name="index" options={{ title: "Today" }} />
      <Tabs.Screen name="scan" options={{ title: "Scan" }} />
      <Tabs.Screen name="plans" options={{ title: "Plans" }} />
    </Tabs>
  );
}

const tabMeta: Record<
  string,
  {
    label: string;
    icon: ComponentType<{ size: number; color: string; fill?: string }>;
  }
> = {
  index: { label: "Today", icon: Home },
  scan: { label: "Scan", icon: ScanLine },
  plans: { label: "Plans", icon: CalendarDays },
};

function FloatingTabBar({ state, descriptors, navigation }: any) {
  const insets = useSafeAreaInsets();
  const bottomOffset = Platform.OS === "web" ? 12 : Math.max(insets.bottom - 10, 12);

  return (
    <View
      pointerEvents="box-none"
      className="absolute left-0 right-0"
      style={{ bottom: bottomOffset }}
    >
      <View style={styles.shell}>
        {state.routes.map((route: any, index: number) => {
          const focused = state.index === index;
          const options = descriptors[route.key]?.options ?? {};
          const meta = tabMeta[route.name] ?? {
            label: options.title ?? route.name,
            icon: Home,
          };
          const Icon = meta.icon;
          const color = focused ? colors.primary : colors.muted;

          function onPress() {
            const event = navigation.emit({
              type: "tabPress",
              target: route.key,
              canPreventDefault: true,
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
              className="items-center justify-center flex-1 h-full"
            >
              <View
                style={[
                  styles.iconPocket,
                  focused ? styles.iconPocketActive : null,
                ]}
              >
                <Icon
                  size={22}
                  color={color}
                  fill={route.name === "index" && focused ? color : "transparent"}
                />
              </View>
              <Text
                className={`mt-0.5 text-[11px] font-bold ${focused ? "text-app-primary" : "text-app-muted"}`}
              >
                {meta.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  shell: {
    alignItems: "center",
    alignSelf: "center",
    backgroundColor: colors.surface,
    borderRadius: 32,
    flexDirection: "row",
    height: 64,
    justifyContent: "space-around",
    maxWidth: 430,
    paddingHorizontal: 10,
    shadowColor: "#111827",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
    width: "86%",
  },
  iconPocket: {
    alignItems: "center",
    borderRadius: 20,
    height: 34,
    justifyContent: "center",
    width: 44,
  },
  iconPocketActive: {
    backgroundColor: "rgba(37, 99, 235, 0.1)",
  },
});
