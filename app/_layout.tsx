import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          headerShown: false,
          headerTitle: "RN List",
        }}
      />
      <Stack.Screen
        name="settingScreen"
        options={{ 
          headerShown: true, 
          headerTitle: "Setting Screen"
         }}
      />
    </Stack>
  );
}
