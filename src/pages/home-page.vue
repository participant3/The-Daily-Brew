<script setup lang="ts">
import { useTemplateRef } from "vue";

import CloseButton from "../components/atoms/close-button.vue";
import IntroSection from "../components/organisms/intro-section.vue";
import ReviewCarousel from "../components/organisms/review-carousel.vue";
import FeedbackSection from "../components/organisms/feedback-section.vue";
import baristaImage from "../assets/barista/barista.png";
import PromotionBanner from "../components/molecules/promotion-banner.vue";

const popup = useTemplateRef<HTMLDialogElement>("popup");

const openPopup = () => popup.value?.showModal();
const closePopup = () => popup.value?.close();
</script>

<template>
  <PromotionBanner />
  <IntroSection />

  <ReviewCarousel @open-feedback="openPopup" />

  <dialog
    ref="popup"
    class="feedback-dialog"
    aria-labelledby="experience-feedback-heading"
  >
    <div class="feedback-dialog__actions">
      <CloseButton label="Close feedback popup" autofocus @click="closePopup" />
    </div>
    <div class="feedback-dialog__content">
      <FeedbackSection class="feedback-dialog__form" />
      <img
        class="feedback-dialog__image"
        :src="baristaImage"
        alt="Barista"
        width="281"
        height="350"
      />
    </div>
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
  color: v.$color-primary;
  background: v.$color-white;

  &::backdrop {
    background: rgba(v.$color-primary, 0.55);
  }

  &__actions {
    display: flex;
    justify-content: flex-end;
    padding: v.$spacing-md v.$spacing-md 0;
  }

  &__content {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 38%);
    align-items: center;
    padding-inline-end: v.$spacing-xl;
  }

  &__form {
    width: 100%;
  }

  &__image {
    display: block;
    width: 100%;
    max-width: 281px;
    height: auto;
    justify-self: center;
    border-radius: v.$radius-lg;

    @media (max-width: 800px) {
      display: none;
    }
  }
}

@media (max-width: 800px) {
  .feedback-dialog__content {
    grid-template-columns: minmax(0, 1fr);
    padding-inline-end: 0;
  }
}
</style>
