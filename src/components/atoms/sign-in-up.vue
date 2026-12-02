<script setup lang="ts">
defineProps<{
  label: string;
  active: boolean;
}>();
</script>

<template>
  <button
    type="button"
    class="sign-in-up"
    :class="{ 'sign-in-up--active': active }"
    :aria-pressed="active"
  >
    {{ label }}
  </button>
</template>

<style scoped lang="scss">
@use "../../styles/variables" as v;

.sign-in-up {
  padding: 12px 24px;
  background-color: v.$color-cream;
  color: v.$color-primary;
  border: none;
  border-radius: v.$radius-md;
  cursor: pointer;

  &--active {
    background-color: v.$color-primary;
    color: v.$color-white;
  }
}
</style>
