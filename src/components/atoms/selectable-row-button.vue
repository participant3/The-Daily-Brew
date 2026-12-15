// I used this for the filterbutton options

<script setup lang="ts">
import { Check } from "lucide-vue-next";

defineProps<{
  label: string;
  selected?: boolean;
}>();
</script>

<template>
  <button
    type="button"
    class="selectable-row-button"
    :class="{ selected }"
    :aria-pressed="selected">
    
    <span class="selectable-row-button__label">
      <slot name="icon" />
      {{ label }}
    </span>

    <Check v-if="selected" :size="18" aria-hidden="true" />
  </button>
</template>

<style scoped lang="scss">
@use "../../styles/variables" as v;

.selectable-row-button {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: v.$spacing-sm;
  width: 100%;
  min-height: 48px;
  padding: v.$spacing-sm v.$spacing-md;
  border: 1px solid rgba(v.$color-secondary, 0.5);
  border-radius: v.$radius-lg;
  background: v.$color-white;
  color: inherit;
  font-weight: 600;
  text-align: left;
  box-shadow: 0 2px 4px rgba(v.$color-primary, 0.08);

  &__label {
    display: inline-flex;
    align-items: center;
    gap: v.$spacing-sm;
  }

  &:hover {
    border-color: v.$color-secondary;
    background: #fff8ee;
  }
}

.selectable-row-button.selected {
  border-color: v.$color-primary;
  background: v.$color-primary;
  color: v.$color-white;
}

.selectable-row-button:focus-visible {
  outline: 2px solid v.$color-primary;
  outline-offset: 2px;
}
</style>
