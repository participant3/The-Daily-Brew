<script setup lang="ts">
defineProps<{
  text: string;
  variant?: "pill";
}>();
</script>

<template>
  <button
    class="explore-button"
    :class="{ 'explore-button--pill': variant === 'pill' }"
  >
    {{ text }}
  </button>
</template>

<style scoped lang="scss">
@use "../../styles/variables" as v; // gets the variables from _variables.scss file.

.explore-button {
  background-color: v.$color-primary;
  color: v.$color-white;
  padding: v.$spacing-md v.$spacing-dxl;
  font-size: 25px;
  max-width: 100%;
  border: none;
  border-radius: v.$radius-md;
  transition: background-color 0.3s ease;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5);

  &:hover {
    background-color: v.$color-secondary;
  }

  &--pill {
    min-height: 48px;
    padding: v.$spacing-sm v.$spacing-xl;
    border: 1px solid #fbf0dd;
    border-radius: 999px;
    background-color: v.$color-secondary;
    font-family: v.$font-heading;
    font-size: 16px;
    font-weight: 700;

    &:hover {
      background-color: #fbf0dd;
      color: v.$color-primary;
    }

    &:focus-visible {
      outline: 2px solid v.$color-white;
      outline-offset: 4px;
    }
  }
}
</style>
