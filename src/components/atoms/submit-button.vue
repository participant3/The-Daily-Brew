<template>
  <button type="submit" class="submit-button">
    <slot />
  </button>
</template>

<style scoped lang="scss">
@use "../../styles/variables" as v;

.submit-button {
  min-height: 44px;
  padding: v.$spacing-sm v.$spacing-lg;
  border: 1px solid v.$color-primary;
  border-radius: v.$radius-md;
  background: v.$color-primary;
  color: v.$color-white;

  &:enabled:hover {
    background: v.$color-secondary;
  }

  &:focus-visible {
    outline: 2px solid v.$color-secondary;
    outline-offset: 2px;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
}
</style>
