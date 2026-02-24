import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { LoginForm } from "@/components/login-form";
import { ThemedView } from "@/components/themed-view";

export default function LoginScreen() {
  return (
    <ThemedView style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }}>
        <LoginForm onIrARecuperar={() => router.push("/(auth)/forgot-password")} />
      </SafeAreaView>
    </ThemedView>
  );
}
