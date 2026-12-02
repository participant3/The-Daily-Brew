<script setup lang="ts">
import { computed, ref } from "vue";
import { translate } from "../../../utils/i18n.ts";
import SubmitButton from "../atoms/submit-button.vue";
import RatingSelector from "../molecules/rating-selector.vue";
import type { Feedback } from "../../types/feedback";

const emit = defineEmits<{ submitted: [] }>();

const questions = [
  { field: "starCount", label: "feedback_form.question_one" },
  { field: "rateAmbience", label: "feedback_form.question_two" },
  { field: "rateQuality", label: "feedback_form.question_three" },
  { field: "rateService", label: "feedback_form.question_four" },
] as const;

const initialFeedback: Feedback = {
  starCount: 0,
  rateAmbience: 0,
  rateQuality: 0,
  rateService: 0,
  feedback: "",
};

const feedback = ref<Feedback>({ ...initialFeedback });
const feedbacks = ref<Feedback[]>([]);
const canSubmit = computed(() => questions.every(({ field }) => feedback.value[field] > 0));

function submitFeedback() {
  if (!canSubmit.value) return;

  feedbacks.value.push({ ...feedback.value });
  feedback.value = { ...initialFeedback };
  emit("submitted");
}
</script>

<template>
  <form class="feedback-section" @submit.prevent="submitFeedback">
    <h2 id="experience-feedback-heading">
      {{ translate("feedback_form.feedback_form_title") }}
    </h2>

    <RatingSelector
      v-for="question in questions"
      :key="question.field"
      v-model="feedback[question.field]"
      :question="translate(question.label)"
    />

    <textarea
      v-model="feedback.feedback"
      :placeholder="translate('feedback_form.share_experience')"
      class="feedback-section__input"
    />

    <SubmitButton class="feedback-section__submit" :disabled="!canSubmit">
      {{ translate("feedback_form.submit_feedback") }}
    </SubmitButton>
  </form>
</template>

<style scoped lang="scss">
@use "../../styles/variables" as v;

.feedback-section {
  padding: v.$spacing-sm clamp(16px, 5vw, #{v.$spacing-xl}) v.$spacing-lg;
  max-width: 800px;
  margin: auto;
  h2 {
    color: v.$color-primary;
    margin-bottom: 24px;
  }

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
    margin: 20px 0;
  }
}
</style>
