import { Stack } from "expo-router";
import FitProvider from "../contexts/FitContext";

export default function RootLayout() {
  return(
    <FitProvider>
      <Stack screenOptions={{ headerShown:false }}>
        <Stack.Screen name="index"/>
        <Stack.Screen name="signup"/>
        <Stack.Screen name="tabs"/>
        <Stack.Screen name="done"/>
      </Stack>
    </FitProvider>
  )
}
