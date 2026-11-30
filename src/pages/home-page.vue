<script setup lang="ts">
import { useTemplateRef } from "vue";
import IntroSection from "../components/organisms/intro-section.vue";
import ReviewCarousel from "../components/organisms/review-carousel.vue";
import FeedbackSection from "../components/organisms/feedback-section.vue";

const feedbackDialog = useTemplateRef<HTMLDialogElement>("feedbackDialog");
</script>

<template>
  <IntroSection />
  <ReviewCarousel @open-feedback="feedbackDialog?.showModal()" />
  <dialog
    id="experience-feedback"
    ref="feedbackDialog"
    class="feedback-dialog"
    aria-labelledby="experience-feedback-heading"
  >
    <button
      class="feedback-dialog__close"
      type="button"
      autofocus
      @click="feedbackDialog?.close()"
    >
      Close
    </button>
    <FeedbackSection />
  </dialog>
</template>

<style scoped lang="scss">
@use "../styles/variables" as v;

.feedback-dialog {
  margin: auto;
  box-sizing: border-box;
  width: min(800px, calc(100% - 2rem));
  max-height: calc(100dvh - 2rem);
  padding: 0;
  border: 1px solid v.$color-cream;
  border-radius: v.$radius-lg;
  background: v.$color-white;

  &::backdrop {
    background: rgb(0 0 0 / 55%);
  }

  &__close {
    display: block;
    margin: v.$spacing-md v.$spacing-md 0 auto;
    padding: v.$spacing-sm v.$spacing-md;
    border: 1px solid v.$color-primary;
    border-radius: v.$radius-md;
    color: v.$color-primary;
    background: v.$color-white;
    cursor: pointer;
  }
}
</style>
