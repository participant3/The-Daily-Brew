<script setup lang="ts">
import CloseButton from "../atoms/close-button.vue";

defineOptions({
  inheritAttrs: false,
});

defineProps<{
  isOpen: boolean;
  closeLabel: string;
}>();

const emit = defineEmits<{
  closed: [];
}>();
</script>

<template>
  <div
    v-if="isOpen"
    class="modal-overlay"
    @click.self="emit('closed')"
    @keydown.esc.stop="emit('closed')"
  >
    <div class="modal-dialog" v-bind="$attrs" role="dialog" aria-modal="true">
      <div class="modal-dialog__header">
        <slot name="heading" />

        <CloseButton
          class="modal-dialog__close"
          :label="closeLabel"
          @click="emit('closed')"
        />
      </div>

      <slot />
    </div>
  </div>
</template>

<style scoped lang="scss">
@use "../../styles/variables" as v;

.modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(v.$color-primary, 0.55);
}

.modal-dialog {
  width: min(var(--modal-width, 420px), calc(100% - 2rem));
  max-height: calc(100dvh - 2rem);
  padding: var(--modal-padding, 0);
  border: 1px solid v.$color-secondary;
  border-radius: v.$radius-lg;
  background: v.$color-white;
  color: v.$color-primary;
  text-align: left;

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
