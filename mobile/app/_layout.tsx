import ArtistSheet from "../src/components/ArtistSheet";
import { Stack } from "expo-router";
import { StatusBar } from "react-native";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import { Provider, useColors, useDemo } from "../src/demo";
function Shell() {
  const c = useColors();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: c.card }}>
      <StatusBar barStyle={useDemo().dark ? "light-content" : "dark-content"} />
      <SafeAreaView
        edges={[]}
        style={{
          flex: 1,
          width: "100%",
          maxWidth: 540,
          alignSelf: "center",
          backgroundColor: c.bg,
        }}
      >
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: c.bg },
          }}
        />
      </SafeAreaView>
    </SafeAreaView>
  );
}
export default function Layout() {
  return (
    <SafeAreaProvider>
      <Provider>
        <Shell />
        <ArtistSheet />
      </Provider>
    </SafeAreaProvider>
  );
}
