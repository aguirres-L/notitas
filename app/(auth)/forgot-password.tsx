import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { ForgotPasswordForm } from "@/components/forgot-password-form";
import { ThemedView } from "@/components/themed-view";

export default function ForgotPasswordScreen() {
  return (
    <ThemedView style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }}>
        <ForgotPasswordForm onVolver={() => router.back()} />
      </SafeAreaView>
    </ThemedView>
  );
}
