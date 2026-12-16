import {
  Archivo_400Regular,
  Archivo_800ExtraBold,
  useFonts,
} from "@expo-google-fonts/archivo";
import { SplashScreen, Stack } from "expo-router";
import { useEffect } from "react";

SplashScreen.preventAutoHideAsync();

export default function Rootlayout() {
  const [loaded, error] = useFonts({
    Archivo_400Regular,
    Archivo_800ExtraBold,
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
}
