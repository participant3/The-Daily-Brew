import { createStore } from "vuex";
import type { SavedFeedback } from "../src/types/feedback";

export const feedbackStore = createStore({
  state: {
    entries: [] as SavedFeedback[],
  },

  getters: {
    getFeedbackByUser: (state) => (userId: number) =>
      state.entries.filter((entry) => entry.userID === userId),
  },

  mutations: {
    setFeedback(state, entries: SavedFeedback[]) {
      state.entries = entries;
    },
  },

  actions: {
    saveFeedback({ commit, state }, entry: SavedFeedback) {
      const entries = [entry, ...state.entries];
      localStorage.setItem("feedback", JSON.stringify(entries));
      commit("setFeedback", entries);
    },

    restoreFeedback({ commit }) {
      const stored = localStorage.getItem("feedback");
      if (stored) commit("setFeedback", JSON.parse(stored));
    },
  },
});
