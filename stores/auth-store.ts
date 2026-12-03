import { computed, ref } from "vue";
import { getCurrentUser, type DemoProfile, type DemoSession } from "../src/services/auth-service";

const sessionKey = "daily-brew.demo-access-token";
const profile = ref<DemoProfile | null>(null);

export const demoUser = computed(() => profile.value?.firstName || profile.value?.username || "");
export const demoUserImage = computed(() => profile.value?.image || "");
export const authMode = ref<"sign-in" | "sign-up" | null>(null);

export function startDemoSession(session: DemoSession) {
  const { username, firstName, image } = session;
  profile.value = { username, firstName, image };
  try {
    localStorage.setItem(sessionKey, session.accessToken);
  } catch {
    // The current visit can still continue when browser storage is unavailable.
  }
}

export function signOut() {
  profile.value = null;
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

    const currentUser = await getCurrentUser(accessToken);
    if (localStorage.getItem(sessionKey) !== accessToken) return;

    if (currentUser) {
      profile.value = currentUser;
    } else {
      signOut();
    }
  } catch {
    // Keep the token available for a later reload if verification is temporarily unavailable.
  }
}
