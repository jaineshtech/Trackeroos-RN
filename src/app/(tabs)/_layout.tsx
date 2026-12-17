import { Tabs } from "expo-router";
import { Pressable } from "react-native";

export default function Tablayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarButton: ({ ref, ...props }) => (
          <Pressable
            {...props}
            android_ripple={{ color: 'transparent' }}
          />
        ),
      }}
    >
      <Tabs.Screen name="index" options={{ title: "Home" }} />
      <Tabs.Screen name="trips" options={{ title: "trips" }} />
      <Tabs.Screen name="reports" options={{ title: "reports" }} />
      <Tabs.Screen name="settings" options={{ title: "settings" }} />
    </Tabs>
  );
}
