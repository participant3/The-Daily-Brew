<script setup lang="ts">
defineProps<{ label: string; plain?: boolean }>();
</script>

<template>
  <button
    type="button"
    class="close-button"
    :class="{ 'close-button--plain': plain }"
    :aria-label="label"
  >
    &times;
  </button>
</template>

<style scoped lang="scss">
@use "../../styles/variables" as v;

.close-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 44px;
  min-height: 44px;
  padding: 0;
  border: 1px solid v.$color-secondary;
  border-radius: v.$radius-md;
  background: v.$color-dark-background-x;
  color: v.$color-primary;
  font-size: 24px;

  &--plain {
    min-width: 42px;
    min-height: 42px;
    border-color: transparent;
    background: transparent;
    font-size: 20px;
  }

  &:hover,
  &:focus-visible {
    border-color: v.$color-primary;
    background: v.$color-primary;
    color: v.$color-white;
  }

  &:focus-visible {
    outline: 2px solid v.$color-secondary;
    outline-offset: 2px;
  }
}
</style>
