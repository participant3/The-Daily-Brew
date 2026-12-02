<script setup lang="ts">
defineProps<{ message: string }>();
</script>

<template>
  <div role="status">
    <p v-if="message" class="feedback-confirmation">{{ message }}</p>
  </div>
</template>

<style scoped lang="scss">
@use "../../styles/variables" as v;

.feedback-confirmation {
  position: fixed;
  inset-inline-end: v.$spacing-md;
  inset-block-start: calc(var(--feedback-toast-offset, 0px) + #{v.$spacing-md});
  z-index: 9;
  max-width: min(360px, calc(100% - #{2 * v.$spacing-md}));
  padding: v.$spacing-sm v.$spacing-md;
  border: 1px solid v.$color-secondary;
  border-radius: v.$radius-md;
  background: v.$color-white;
  color: v.$color-primary;
  line-height: 1.5;
  box-shadow: 0 6px 20px rgba(v.$color-primary, 0.18);
}
</style>
