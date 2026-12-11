<script setup lang="ts">
import { computed, ref } from "vue";
import { store } from "../../../stores/auth-store";
import { feedbackStore } from "../../../stores/feedback-store";
import { translate } from "../../../utils/i18n.ts";
import SubmitButton from "../atoms/submit-button.vue";
import RatingSelector from "../molecules/rating-selector.vue";
import { feedbackQuestions, type Feedback } from "../../types/feedback";

const emit = defineEmits<{ submitted: [] }>();

const initialFeedback: Feedback = {
  starCount: 0,
  rateAmbience: 0,
  rateQuality: 0,
  rateService: 0,
  feedback: "",
};

const feedback = ref<Feedback>({ ...initialFeedback });
const isSubmitting = ref(false);
const saveFailed = ref(false);
const canSubmit = computed(() =>
  feedbackQuestions.every(({ field }) => feedback.value[field] > 0),
);

async function submitFeedback() {
  if (!canSubmit.value || isSubmitting.value) return;

  saveFailed.value = false;
  const user = store.state.user;
  if (user) {
    isSubmitting.value = true;
    try {
      await feedbackStore.dispatch("saveFeedback", {
        ...feedback.value,
        feedback: feedback.value.feedback.trim(),
        id: crypto.randomUUID(),
        userID: user.id,
        date: new Date().toISOString(),
      });
    } catch {
      saveFailed.value = true;
      return;
    } finally {
      isSubmitting.value = false;
    }
  }
  feedback.value = { ...initialFeedback };
  emit("submitted");
}
</script>

<template>
  <form class="feedback-section" @submit.prevent="submitFeedback">
    <RatingSelector
      v-for="question in feedbackQuestions"
      :key="question.field"
      v-model="feedback[question.field]"
      :question="translate(question.label)"
    />

    <textarea
      v-model="feedback.feedback"
      :placeholder="translate('feedback_form.share_experience')"
      class="feedback-section__input"
    />

    <p v-if="saveFailed" role="alert">{{ translate("feedback_form.save_failed") }}</p>
    <SubmitButton class="feedback-section__submit" :disabled="!canSubmit || isSubmitting">
      {{ translate("feedback_form.submit_feedback") }}
    </SubmitButton>
  </form>
</template>

<style scoped lang="scss">
@use "../../styles/variables" as v;

.feedback-section {
  &__input {
    width: 100%;
    min-height: 100px;
    padding: 12px;
    border: 1px solid v.$color-primary;
    border-radius: v.$radius-lg;
    background: v.$color-white;
    color: v.$color-primary;
    resize: vertical;
  }

  &__submit {
    margin-top: v.$spacing-md;
  }
}
</style>
