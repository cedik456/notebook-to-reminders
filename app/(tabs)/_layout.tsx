import { Tabs } from "expo-router";
import { CalendarDays, Home, ScanLine } from "lucide-react-native";
import { ReactNode } from "react";
import { Platform, View } from "react-native";
import { colors, shadow } from "../../src/theme";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarLabelStyle: { fontSize: 11, fontWeight: "700" },
        tabBarStyle: {
          position: "absolute",
          left: 20,
          right: 20,
          bottom: Platform.OS === "ios" ? 24 : 18,
          height: 68,
          borderRadius: 26,
          borderTopWidth: 0,
          backgroundColor: colors.surface,
          paddingBottom: 10,
          paddingTop: 8,
          ...shadow
        }
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Today",
          tabBarIcon: ({ color, focused }) => (
            <TabIcon focused={focused}>
              <Home size={21} color={color} fill={focused ? color : "transparent"} />
            </TabIcon>
          )
        }}
      />
      <Tabs.Screen
        name="scan"
        options={{
          title: "Scan",
          tabBarIcon: ({ color, focused }) => (
            <TabIcon focused={focused} raised>
              <ScanLine size={22} color={focused ? "#FFFFFF" : color} />
            </TabIcon>
          )
        }}
      />
      <Tabs.Screen
        name="plans"
        options={{
          title: "Plans",
          tabBarIcon: ({ color, focused }) => (
            <TabIcon focused={focused}>
              <CalendarDays size={21} color={color} />
            </TabIcon>
          )
        }}
      />
    </Tabs>
  );
}

function TabIcon({ children, focused, raised }: { children: ReactNode; focused: boolean; raised?: boolean }) {
  if (raised) {
    return (
      <View
        style={{
          width: 42,
          height: 42,
          borderRadius: 21,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: focused ? colors.primary : colors.softBlue,
          marginTop: -8
        }}
      >
        {children}
      </View>
    );
  }

  return (
    <View
      style={{
        width: 30,
        height: 30,
        borderRadius: 15,
        alignItems: "center",
        justifyContent: "center"
      }}
    >
      {children}
    </View>
  );
}
