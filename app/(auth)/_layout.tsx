import { Stack } from "expo-router";

export default function AuthLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: true,
        headerBackTitle: "Atrás",
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen
        name="login"
        options={{
          title: "Notitas",
          headerTitleAlign: "center",
        }}
      />
      <Stack.Screen
        name="forgot-password"
        options={{
          title: "Recuperar contraseña",
          headerTitleAlign: "center",
        }}
      />
    </Stack>
  );
}
