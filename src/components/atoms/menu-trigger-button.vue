<script setup lang="ts">
defineProps<{ label: string }>();
</script>

<template>
  <button type="button" class="menu-trigger-button">
    <slot name="icon">
      <span class="menu-trigger-button__icon" aria-hidden="true">
        <span></span>
        <span></span>
        <span></span>
      </span>
    </slot>
    {{ label }}
    <slot name="indicator" />
  </button>
</template>

<style scoped lang="scss">
@use "../../styles/variables" as v;

.menu-trigger-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: v.$spacing-sm;
  min-height: 44px;
  padding: v.$spacing-sm v.$spacing-lg;
  border: 1px solid v.$color-secondary;
  border-radius: 999px;
  background: v.$color-white;
  color: v.$color-primary;
  font-weight: 600;
  box-shadow: 0 2px 6px rgba(v.$color-primary, 0.1);
}

.menu-trigger-button:hover {
  background: v.$color-cream;
}

.menu-trigger-button:focus-visible {
  outline: 2px solid v.$color-primary;
  outline-offset: 2px;
}

.menu-trigger-button__icon {
  display: grid;
  gap: v.$spacing-xs;
}

.menu-trigger-button__icon span {
  width: 18px;
  height: 2px;
  border-radius: v.$radius-sm;
  background: currentColor;
}
</style>
