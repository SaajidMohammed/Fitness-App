import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Colors } from "@/src/constants";

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: Colors.background,
          },
          headerTintColor: Colors.textPrimary,
          contentStyle: {
            backgroundColor: Colors.background,
          },
        }}
      >
        {/* Bottom Tabs */}
        <Stack.Screen
          name="(tabs)"
          options={{ headerShown: false }}
        />

        {/* Exercise Details (Stack screen outside tabs) */}
        <Stack.Screen
          name="exercise/[id]"
          options={{
            title: "Exercises",
            presentation: "card",
          }}
        />
      </Stack>
    </>
  );
}
