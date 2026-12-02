import { readonly, ref } from "vue";
import { getCurrentUser, type DemoSession } from "../src/services/auth-service";

const sessionKey = "daily-brew.demo-access-token";
const displayName = ref("");

export const demoUser = readonly(displayName);
export const authMode = ref<"sign-in" | "sign-up" | null>(null);

export function startDemoSession(session: DemoSession) {
  displayName.value = session.firstName || session.username;
  try {
    localStorage.setItem(sessionKey, session.accessToken);
  } catch {
    // The current visit can still continue when browser storage is unavailable.
  }
}

export function signOut() {
  displayName.value = "";
  try {
    localStorage.removeItem(sessionKey);
  } catch {
    // The in-memory session is already cleared.
  }
}

export async function restoreDemoSession() {
  try {
    const accessToken = localStorage.getItem(sessionKey);
    if (!accessToken) return;

    const profile = await getCurrentUser(accessToken);
    if (localStorage.getItem(sessionKey) !== accessToken) return;

    if (profile) {
      displayName.value = profile.firstName || profile.username;
    } else {
      signOut();
    }
  } catch {
    // Keep the token available for a later reload if verification is temporarily unavailable.
  }
}
