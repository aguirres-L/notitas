import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import { useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  TextInput,
} from "react-native";
import { loginConEmail } from "@/libs/firebase/auth";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useThemeColor } from "@/hooks/use-theme-color";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

type LoginFormProps = {
  onIrARecuperar: () => void;
};

export function LoginForm({ onIrARecuperar }: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [enviando, setEnviando] = useState(false);
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];
  const inputBg = useThemeColor({}, "background");
  const borderColor = colorScheme === "dark" ? "#333" : "#ddd";

  const refPassword = useRef<TextInput>(null);

  async function handleLogin() {
    const emailTrim = email.trim();
    if (!emailTrim || !password) {
      Alert.alert("Campos requeridos", "Ingresá email y contraseña.");
      return;
    }
    setEnviando(true);
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      await loginConEmail(emailTrim, password);
      router.replace("/(tabs)");
    } catch (err: unknown) {
      const mensaje =
        err && typeof err === "object" && "code" in err
          ? codigoAMensaje((err as { code: string }).code)
          : "No se pudo iniciar sesión. Revisá email y contraseña.";
      Alert.alert("Error al iniciar sesión", mensaje);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <ThemedView style={styles.form}>
        <ThemedText type="subtitle" style={styles.titulo}>
          Iniciar sesión
        </ThemedText>

        <TextInput
          style={[styles.input, { backgroundColor: inputBg, borderColor }]}
          placeholder="Email"
          placeholderTextColor={colors.icon}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          editable={!enviando}
          returnKeyType="next"
          onSubmitEditing={() => refPassword.current?.focus()}
        />
        <TextInput
          ref={refPassword}
          style={[styles.input, { backgroundColor: inputBg, borderColor }]}
          placeholder="Contraseña"
          placeholderTextColor={colors.icon}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          editable={!enviando}
          returnKeyType="done"
          onSubmitEditing={handleLogin}
        />

        <Pressable
          style={({ pressed }) => [
            styles.boton,
            { backgroundColor: colors.tint, opacity: pressed ? 0.85 : 1 },
          ]}
          onPress={handleLogin}
          disabled={enviando}
        >
          {enviando ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <ThemedText style={styles.botonTexto}>Entrar</ThemedText>
          )}
        </Pressable>

        <Pressable
          style={styles.linkRecuperar}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            onIrARecuperar();
          }}
          disabled={enviando}
        >
          <ThemedText type="link">¿Olvidaste tu contraseña?</ThemedText>
        </Pressable>
      </ThemedView>
    </KeyboardAvoidingView>
  );
}

function codigoAMensaje(code: string): string {
  const map: Record<string, string> = {
    "auth/invalid-credential": "Email o contraseña incorrectos.",
    "auth/invalid-email": "El email no es válido.",
    "auth/user-disabled": "Esta cuenta fue deshabilitada.",
    "auth/too-many-requests": "Demasiados intentos. Probá más tarde.",
  };
  return map[code] ?? "No se pudo iniciar sesión. Revisá email y contraseña.";
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
  },
  form: {
    padding: 24,
    gap: 16,
  },
  titulo: {
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
  },
  boton: {
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 8,
  },
  botonTexto: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  linkRecuperar: {
    alignSelf: "center",
    paddingVertical: 12,
  },
});
