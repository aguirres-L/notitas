import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut,
  type UserCredential,
  type User,
} from "firebase/auth";
import { auth } from "./firebase";

/**
 * Inicia sesión con email y contraseña.
 * @throws Error con mensaje legible si falla (credenciales inválidas, etc.)
 */
export async function loginConEmail(
  email: string,
  password: string
): Promise<UserCredential> {
  return signInWithEmailAndPassword(auth, email.trim(), password);
}

/**
 * Envía un correo a Firebase para que el usuario pueda restablecer su contraseña.
 * Firebase envía el email; no manejamos nosotros el envío.
 * @throws Error si el email no está registrado o falla el envío
 */
export async function enviarRecuperacionPassword(email: string): Promise<void> {
  return sendPasswordResetEmail(auth, email.trim());
}

/**
 * Cierra la sesión del usuario actual.
 */
export async function cerrarSesion(): Promise<void> {
  return signOut(auth);
}

/**
 * Registro con email y contraseña (para uso futuro en pantalla de registro).
 */
export async function registrarConEmail(
  email: string,
  password: string
): Promise<UserCredential> {
  return createUserWithEmailAndPassword(auth, email.trim(), password);
}

// Re-exportar tipo para quien use el hook
export type { User };
