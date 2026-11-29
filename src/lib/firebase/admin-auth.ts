import {
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  type User,
} from "firebase/auth";
import { getFirebaseClientAuth } from "@/lib/firebase/config";

export const ALLOWED_ADMIN_EMAIL = "luunhuthang2402@gmail.com";

export function isAuthorizedAdminUser(
  user: Pick<User, "email" | "emailVerified"> | null | undefined
): boolean {
  if (!user?.email) return false;
  return (
    user.email.trim().toLowerCase() === ALLOWED_ADMIN_EMAIL &&
    user.emailVerified === true
  );
}

export function formatAdminUnauthorizedMessage(
  locale: "vi" | "en",
  email?: string | null,
  unverified = false
): string {
  const shownEmail =
    email?.trim() || (locale === "vi" ? "Tài khoản này" : "This account");

  if (unverified) {
    return locale === "vi"
      ? `${shownEmail} chưa được xác minh email. Vui lòng đăng nhập bằng tài khoản Google quản trị.`
      : `${shownEmail} is not email-verified. Please sign in with the authorized Google account.`;
  }

  return locale === "vi"
    ? `${shownEmail} không có quyền truy cập khu vực quản trị.`
    : `${shownEmail} is not authorized to access the admin area.`;
}

async function ensureAuthorizedCredential(
  user: User,
  locale: "vi" | "en"
): Promise<User> {
  if (isAuthorizedAdminUser(user)) {
    return user;
  }
  const auth = getFirebaseClientAuth();
  await signOut(auth);
  const matchesEmail = user.email?.trim().toLowerCase() === ALLOWED_ADMIN_EMAIL;
  throw new Error(
    formatAdminUnauthorizedMessage(locale, user.email, matchesEmail && !user.emailVerified)
  );
}

export async function signInAdminWithGoogle(locale: "vi" | "en"): Promise<User> {
  const auth = getFirebaseClientAuth();
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({
    prompt: "select_account",
  });
  const credential = await signInWithPopup(auth, provider);
  return ensureAuthorizedCredential(credential.user, locale);
}

export async function signInAdminWithEmail(
  email: string,
  password: string,
  locale: "vi" | "en"
): Promise<User> {
  const normalized = email.trim().toLowerCase();
  if (normalized !== ALLOWED_ADMIN_EMAIL) {
    throw new Error(formatAdminUnauthorizedMessage(locale, email));
  }
  const auth = getFirebaseClientAuth();
  const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
  return ensureAuthorizedCredential(credential.user, locale);
}

export async function signOutAdmin(): Promise<void> {
  const auth = getFirebaseClientAuth();
  await signOut(auth);
}
