import type { Module } from "vuex";
import type { RootState } from "../index";
import type { SavedFeedback } from "../../src/types/feedback";

export interface FeedbackState {
  entries: SavedFeedback[];
}

const feedback: Module<FeedbackState, RootState> = {
  namespaced: true,

  state: {
    entries: [],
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
};

export default feedback;
