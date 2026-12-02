<script setup lang="ts">
import { useTemplateRef } from "vue";
import CloseButton from "../atoms/close-button.vue";

defineProps<{ headingId: string; closeLabel: string }>();
const emit = defineEmits<{ closed: [] }>();
const dialog = useTemplateRef<HTMLDialogElement>("dialog");

function open() {
  if (dialog.value && !dialog.value.open) dialog.value.showModal();
}

function close() {
  if (!dialog.value?.open) return false;
  dialog.value.close();
  return true;
}

defineExpose({ open, close });
</script>

<template>
  <dialog
    ref="dialog"
    class="modal-dialog"
    :aria-labelledby="headingId"
    @close="emit('closed')"
    @keydown.esc.capture.prevent.stop="close"
  >
    <div class="modal-dialog__header">
      <slot name="heading" />
      <CloseButton
        class="modal-dialog__close"
        :label="closeLabel"
        autofocus
        @click="close"
      />
    </div>
    <slot />
  </dialog>
</template>

<style scoped lang="scss">
@use "../../styles/variables" as v;

.modal-dialog {
  margin: auto;
  width: min(var(--modal-width, 420px), calc(100% - 2rem));
  max-height: calc(100dvh - 2rem);
  padding: var(--modal-padding, 0);
  border: 1px solid var(--modal-border-color, #{v.$color-secondary});
  border-radius: v.$radius-lg;
  background: v.$color-white;
  color: v.$color-primary;
  text-align: left;

  &::backdrop {
    background: rgba(v.$color-primary, 0.55);
  }

  &__header {
    display: flex;
    align-items: center;
    gap: v.$spacing-sm;
    padding: var(--modal-header-padding, 0);
    margin-bottom: var(--modal-header-spacing, 0);
  }

  &__close {
    margin-inline-start: auto;
    flex-shrink: 0;
  }
}
</style>
