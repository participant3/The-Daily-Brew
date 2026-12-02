<script setup lang="ts">
import { onMounted, onUnmounted, ref, useTemplateRef } from "vue";
import { translate } from "../../../utils/i18n";

import ModalDialog from "../molecules/modal-dialog.vue";
import FeedbackConfirmation from "../molecules/feedback-confirmation.vue";
import FeedbackSection from "./feedback-section.vue";
import baristaImage from "../../assets/barista/barista.png";

const popup = useTemplateRef<InstanceType<typeof ModalDialog>>("popup");
const showConfirmation = ref(false);
const navbarHeight = ref(0);
let confirmationTimer: ReturnType<typeof setTimeout> | undefined;
let navbarObserver: ResizeObserver | undefined;

function open() {
  popup.value?.open();
}

defineExpose({ open });

function confirmFeedback() {
  popup.value?.close();
  showConfirmation.value = true;
  clearTimeout(confirmationTimer);
  confirmationTimer = setTimeout(() => {
    showConfirmation.value = false;
  }, 3000);
}

onMounted(() => {
  const navbar = document.querySelector(".nav-bar");
  if (!navbar) return;

  const measureNavbar = () => {
    navbarHeight.value = navbar.getBoundingClientRect().height;
  };

  measureNavbar();
  navbarObserver = new ResizeObserver(measureNavbar);
  navbarObserver.observe(navbar);
});

onUnmounted(() => {
  clearTimeout(confirmationTimer);
  navbarObserver?.disconnect();
});
</script>

<template>
  <ModalDialog
    ref="popup"
    class="feedback-dialog"
    heading-id="experience-feedback-heading"
    close-label="Close feedback popup"
  >
    <div class="feedback-dialog__content">
      <FeedbackSection
        class="feedback-dialog__form"
        @submitted="confirmFeedback"
      />
      <img
        class="feedback-dialog__image"
        :src="baristaImage"
        alt="Barista"
        width="281"
        height="350"
      />
    </div>
  </ModalDialog>
  <FeedbackConfirmation
    :message="showConfirmation ? translate('feedback_form.confirmation') : ''"
    :style="{ '--feedback-toast-offset': `${navbarHeight}px` }"
  />
</template>

<style scoped lang="scss">
@use "../../styles/variables" as v;

.feedback-dialog {
  --modal-width: 800px;
  --modal-border-color: #{v.$color-cream};
  --modal-header-padding: #{v.$spacing-md} #{v.$spacing-md} 0;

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
