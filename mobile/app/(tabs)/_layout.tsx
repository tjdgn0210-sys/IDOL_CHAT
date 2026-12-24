import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useColors } from "../../src/demo";
export default function Layout() {
  const c = useColors();
  return (
    <Tabs
      safeAreaInsets={{ bottom: 0 }}
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: c.accent,
        tabBarInactiveTintColor: c.sub,
        tabBarStyle: {
          backgroundColor: c.bg,
          height: 68,
          paddingTop: 6,
          paddingBottom: 9,
          borderTopColor: c.card,
        },
        tabBarLabelStyle: { fontSize: 12, fontWeight: "600" },
      }}
    >
      {["discover", "index", "explore", "archive", "me"].map((name, i) => (
        <Tabs.Screen
          key={name}
          name={name}
          options={{
            title: ["아티스트", "채팅", "피드", "보관함", "내 정보"][i],
            tabBarIcon: ({ color, focused }) => (
              <Ionicons
                size={24}
                color={color}
                name={
                  ([
                    "people",
                    "chatbubble-ellipses",
                    "sparkles",
                    "heart",
                    "person",
                  ][i] + (focused ? "" : "-outline")) as any
                }
              />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
