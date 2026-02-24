import { Redirect } from "expo-router";
import { ActivityIndicator, StyleSheet } from "react-native";
import { useAuth } from "@/contexts/auth-context";
import { ThemedView } from "@/components/themed-view";
import { useThemeColor } from "@/hooks/use-theme-color";

/**
 * Pantalla raíz: redirige a login si no hay sesión, o a (tabs) si ya está logueado.
 */
export default function IndexScreen() {
  const { usuario, cargando } = useAuth();
  const backgroundColor = useThemeColor({}, "background");

  if (cargando) {
    return (
      <ThemedView style={[styles.centered, { backgroundColor }]}>
        <ActivityIndicator size="large" />
      </ThemedView>
    );
  }

  if (!usuario) {
    return <Redirect href="/(auth)/login" />;
  }

  return <Redirect href="/(tabs)" />;
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
