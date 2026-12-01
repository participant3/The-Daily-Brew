<script setup lang="ts">
import { ref } from "vue";
import { translate } from "../../../utils/i18n.ts";
import RatingSelector from "../molecules/rating-selector.vue";
import type { Feedback } from "../../types/feedback";

const feedback = ref<Feedback>({
  starCount: 0,
  rateAmbience: 0,
  rateQuality: 0,
  rateService: 0,
  feedback: "",
});

const feedbacks = ref<Feedback[]>([]);

function submitFeedback() {
  feedbacks.value.push({ ...feedback.value });

  feedback.value = {
    starCount: 0,
    rateAmbience: 0,
    rateQuality: 0,
    rateService: 0,
    feedback: "",
  };
}
</script>

<template>
  <section class="feedback-section">
    <h2 id="experience-feedback-heading">
      {{ translate("feedback_form.feedback_form_title") }}
    </h2>

    <RatingSelector
      :question="translate('feedback_form.question_one')"
      v-model="feedback.starCount"
    />

    <RatingSelector
      :question="translate('feedback_form.question_two')"
      v-model="feedback.rateAmbience"
    />

    <RatingSelector
      :question="translate('feedback_form.question_three')"
      v-model="feedback.rateQuality"
    />

    <RatingSelector
      :question="translate('feedback_form.question_four')"
      v-model="feedback.rateService"
    />

    <textarea
      v-model="feedback.feedback"
      :placeholder="translate('feedback_form.share_experience')"
      class="feedback-section__input"
    />

    <button
      class="feedback-section__submit"
      :disabled="
        !feedback.starCount ||
        !feedback.rateAmbience ||
        !feedback.rateQuality ||
        !feedback.rateService
      "
      @click="submitFeedback"
    >
      {{ translate("feedback_form.submit_feedback") }}
    </button>
  </section>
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
    padding: 12px 24px;
    margin: 20px 0;
    background: v.$color-primary;
    color: v.$color-white;
    border: none;
    border-radius: v.$radius-lg;
    cursor: pointer;

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
}
</style>
