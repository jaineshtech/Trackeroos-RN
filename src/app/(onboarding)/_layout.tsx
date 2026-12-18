import { Stack } from "expo-router";

export default function OnboardingLayout() {
    return (
        <Stack>
            <Stack.Screen name="welcome" options={{ headerShown: false }} />
            <Stack.Screen name="vehicle" options={{ headerShown: false }} />
            <Stack.Screen name="permission" options={{ headerShown: false }} />
        </Stack>
    );
}
export const unstable_settings = { initialRouteName: 'welcome' };