import * as Haptics from "expo-haptics";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  TextInput,
} from "react-native";
import { enviarRecuperacionPassword } from "@/libs/firebase/auth";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useThemeColor } from "@/hooks/use-theme-color";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

type ForgotPasswordFormProps = {
  onVolver: () => void;
};

export function ForgotPasswordForm({ onVolver }: ForgotPasswordFormProps) {
  const [email, setEmail] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];
  const inputBg = useThemeColor({}, "background");
  const borderColor = colorScheme === "dark" ? "#333" : "#ddd";

  async function handleEnviar() {
    const emailTrim = email.trim();
    if (!emailTrim) {
      Alert.alert("Email requerido", "Ingresá el email de tu cuenta.");
      return;
    }
    setEnviando(true);
    setEnviado(false);
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      await enviarRecuperacionPassword(emailTrim);
      setEnviado(true);
    } catch (err: unknown) {
      const mensaje =
        err && typeof err === "object" && "code" in err
          ? codigoAMensaje((err as { code: string }).code)
          : "No se pudo enviar el correo. Revisá el email e intentá de nuevo.";
      Alert.alert("Error", mensaje);
    } finally {
      setEnviando(false);
    }
  }

  if (enviado) {
    return (
      <ThemedView style={styles.container}>
        <ThemedView style={styles.form}>
          <ThemedText type="subtitle" style={styles.titulo}>
            Correo enviado
          </ThemedText>
          <ThemedText style={styles.mensaje}>
            Si existe una cuenta con ese email, vas a recibir un enlace para
            restablecer tu contraseña. Revisá la bandeja de entrada y el spam.
          </ThemedText>
          <Pressable
            style={({ pressed }) => [
              styles.boton,
              { backgroundColor: colors.tint, opacity: pressed ? 0.85 : 1 },
            ]}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              onVolver();
            }}
          >
            <ThemedText style={styles.botonTexto}>Volver al login</ThemedText>
          </Pressable>
        </ThemedView>
      </ThemedView>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <ThemedView style={styles.form}>
        <ThemedText type="subtitle" style={styles.titulo}>
          Recuperar contraseña
        </ThemedText>
        <ThemedText style={styles.mensaje}>
          Ingresá el email de tu cuenta y te enviamos un enlace para crear una
          nueva contraseña.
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
          returnKeyType="send"
          onSubmitEditing={handleEnviar}
        />

        <Pressable
          style={({ pressed }) => [
            styles.boton,
            { backgroundColor: colors.tint, opacity: pressed ? 0.85 : 1 },
          ]}
          onPress={handleEnviar}
          disabled={enviando}
        >
          {enviando ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <ThemedText style={styles.botonTexto}>Enviar enlace</ThemedText>
          )}
        </Pressable>

        <Pressable
          style={styles.linkVolver}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            onVolver();
          }}
          disabled={enviando}
        >
          <ThemedText type="link">Volver al login</ThemedText>
        </Pressable>
      </ThemedView>
    </KeyboardAvoidingView>
  );
}

function codigoAMensaje(code: string): string {
  const map: Record<string, string> = {
    "auth/invalid-email": "El email no es válido.",
    "auth/user-not-found": "No hay cuenta con ese email.",
    "auth/too-many-requests": "Demasiados intentos. Probá más tarde.",
  };
  return map[code] ?? "No se pudo enviar el correo. Revisá el email.";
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
  mensaje: {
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
  linkVolver: {
    alignSelf: "center",
    paddingVertical: 12,
  },
});
