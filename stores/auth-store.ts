import { createStore } from "vuex";
import type { User } from "../src/types/auth-user";
import {
  login,
  getCurrentUser,
  refreshSession,
} from "../src/services/auth-service";

type AuthMode = "sign-in" | "sign-up" | null;

export const store = createStore({
  state: {
    user: null as User | null,
    authMode: null as AuthMode,
    accessToken: localStorage.getItem("accessToken") || "",
    refreshToken: localStorage.getItem("refreshToken") || "",
  },

  getters: {
    isAuthenticated(state) {
      return state.user !== null;
    },
  },

  mutations: {
    setAuthMode(state, mode: AuthMode) {
      state.authMode = mode;
    },

    setUser(state, user: User) {
      state.user = user;
    },

    // saving the authentication tokens
    setTokens(state, tokens) {
      state.accessToken = tokens.accessToken;
      state.refreshToken = tokens.refreshToken;

      localStorage.setItem("accessToken", tokens.accessToken);
      localStorage.setItem("refreshToken", tokens.refreshToken);
    },

    clearAuth(state) {
      state.user = null;
      state.accessToken = "";
      state.refreshToken = "";

      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
    },
  },

  actions: {
    async signIn({ commit }, { username, password }) {
      const data = await login(username, password);
      const user = await getCurrentUser(data.accessToken);

      commit("setTokens", data);
      commit("setUser", user);
    },

    // refreshes and get the new tokens
    async refreshAuth({ state, commit }) {
      const data = await refreshSession(state.refreshToken);

      commit("setTokens", data);
    },

    async restoreSession({ state, commit, dispatch }) {
      if (!state.accessToken && !state.refreshToken) return;

      try {
        const user = await getCurrentUser(state.accessToken);
        commit("setUser", user);
      } catch {
        try {
          await dispatch("refreshAuth");

          const user = await getCurrentUser(state.accessToken);
          commit("setUser", user);
        } catch {
          commit("clearAuth");
        }
      }
    },

    signOut({ commit }) {
      commit("clearAuth");
    },
  },
});
