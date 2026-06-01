import { Stack } from "expo-router";
import { ActivityIndicator, View } from "react-native";
import { WaiterProvider, useWaiter } from "../context/WaiterContext";

// ─── Ann Sathi Brand Colors ───────────────────────────────────────────────────
const ANN = {
  orange: "#fe9a54",
  red: "#f16b3f",
  blue: "#456aba",
  darkBlue: "#2a4795",
  orangeLight: "#fff4ec",
  redLight: "#fff0eb",
  blueLight: "#eef2fb",
  darkBlueLight: "#e8ecf7",
};
// ─────────────────────────────────────────────────────────────────────────────

function AppHydrationGuard() {
  const { isReady } = useWaiter();

  // Show a loading screen until AsyncStorage is fully loaded
  if (!isReady) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: "#ffffff", // Updated to match light theme
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <ActivityIndicator size="large" color={ANN.orange} />
      </View>
    );
  }

  // Load the actual screens once ready
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="(tabs)" />
    </Stack>
  );
}

// Ensure the Provider is the absolute root wrapper
export default function RootLayout() {
  return (
    <WaiterProvider>
      <AppHydrationGuard />
    </WaiterProvider>
  );
}
