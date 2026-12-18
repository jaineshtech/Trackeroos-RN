import {
  Archivo_400Regular,
  Archivo_800ExtraBold,
  useFonts,
} from "@expo-google-fonts/archivo";
import { SplashScreen, Stack } from "expo-router";
import { useEffect } from "react";
import { getHasOnboarded } from "../state/storage";
import { SafeAreaView } from "react-native-safe-area-context";

SplashScreen.preventAutoHideAsync();

export default function Rootlayout() {
  const [loaded, error] = useFonts({
    Archivo_400Regular,
    Archivo_800ExtraBold,
  });

  const hasOnboarded = getHasOnboarded();

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  console.log("hasonboarded: ", hasOnboarded);
 return (
    <SafeAreaView style={{flex:1}}>
     <Stack screenOptions={{ headerShown: false }}>
  <Stack.Protected guard={hasOnboarded}>
    <Stack.Screen name="(tabs)" />
  </Stack.Protected>
  <Stack.Protected guard={!hasOnboarded}>
    <Stack.Screen name="(onboarding)" />
  </Stack.Protected>
</Stack>
</SafeAreaView>
 );
}
