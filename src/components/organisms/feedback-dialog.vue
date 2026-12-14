<script setup lang="ts">
import { defineAsyncComponent, ref } from "vue";
import { toast } from "vue3-toastify";
import "vue3-toastify/dist/index.css";
import { translate } from "../../../utils/i18n";

import ModalDialog from "../molecules/modal-dialog.vue";

const FeedbackSection = defineAsyncComponent(
  () => import("./feedback-section.vue")
)
const isOpen = ref(false);

function open() {
  isOpen.value = true;
}

defineExpose({ open });

function confirmFeedback() {
  isOpen.value = false;
  toast.success(translate("feedback_form.confirmation"), {
    position: toast.POSITION.TOP_RIGHT,
    autoClose: 3000,
    hideProgressBar: true,
  });
}

</script>

<template>
  <div class="feedback-dialog">
    <ModalDialog
      :is-open="isOpen"
      :title="translate('feedback_form.feedback_form_title')"
      close-label="Close feedback popup"
      @closed="isOpen = false"
    >
      <FeedbackSection @submitted="confirmFeedback" />
    </ModalDialog>
  </div>
</template>

<style scoped lang="scss">
@use "../../styles/variables" as v;

.feedback-dialog {
  :deep(.side-drawer) {
    width: 480px;
    gap: v.$spacing-lg;
    overflow-y: auto;
    border-inline-start: 1px solid v.$color-cream;
    background: v.$color-white;
    color: v.$color-primary;
    box-shadow: -8px 0 28px rgba(v.$color-primary, 0.22);
  }

  :deep(.side-drawer__header) {
    gap: v.$spacing-md;
  }

}

@media (max-width: 800px) {
  .feedback-dialog :deep(.side-drawer) {
    padding: v.$spacing-md;
  }
}
</style>
