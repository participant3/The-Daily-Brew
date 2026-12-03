import { defineStore } from "pinia";
import { computed, ref } from "vue";
import {
  getCurrentUser,
  refreshSession,
  signIn as apiSignIn,
} from "../src/services/auth-service";
import type { AuthProfile } from "../src/types/auth-user";

const legacyTokenKey = "daily-brew.demo-access-token";

function saveTokens(accessToken: string, refreshToken: string) {
  try {
    localStorage.setItem("accessToken", accessToken);
    if (refreshToken) localStorage.setItem("refreshToken", refreshToken);
    else localStorage.removeItem("refreshToken");
    localStorage.removeItem(legacyTokenKey);
  } catch {
    // The session remains usable in memory when browser storage is unavailable.
  }
}

export const useAuthStore = defineStore("auth", () => {
  const user = ref<AuthProfile | null>(null);
  const authMode = ref<"sign-in" | "sign-up" | null>(null);
  const isLoggedIn = computed(() => user.value !== null);
  let sessionVersion = 0;

  async function signIn(username: string, password: string) {
    const version = ++sessionVersion;
    const { accessToken, refreshToken, ...profile } = await apiSignIn(
      username,
      password,
    );
    if (version !== sessionVersion) return false;

    user.value = profile;
    saveTokens(accessToken, refreshToken);
    return true;
  }

  function signOut() {
    sessionVersion++;
    user.value = null;
    try {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem(legacyTokenKey);
    } catch {}
  }

  async function restoreSession() {
    const version = sessionVersion;
    try {
      let accessToken =
        localStorage.getItem("accessToken") ??
        localStorage.getItem(legacyTokenKey);
      let refreshToken = localStorage.getItem("refreshToken") ?? "";
      if (!accessToken && !refreshToken) return;

      let profile = accessToken ? await getCurrentUser(accessToken) : null;
      if (version !== sessionVersion) return;

      if (!profile && refreshToken) {
        const tokens = await refreshSession(refreshToken);
        if (version !== sessionVersion) return;
        if (tokens) {
          ({ accessToken, refreshToken } = tokens);
          profile = await getCurrentUser(accessToken);
        }
      }

      if (version !== sessionVersion) return;
      if (!profile || !accessToken) {
        signOut();
        return;
      }
      user.value = profile;
      saveTokens(accessToken, refreshToken);
    } catch {}
  }

  return { user, authMode, isLoggedIn, signIn, signOut, restoreSession };
});
