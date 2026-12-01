<script setup lang="ts">
defineProps<{ label: string }>();
</script>

<template>
  <button type="button" class="close-button" :aria-label="label">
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

  &:hover {
    background: v.$color-cream;
  }
}
</style>
