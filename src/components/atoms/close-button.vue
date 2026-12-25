<script setup lang="ts">
defineProps<{ hover?: boolean }>();
</script>

<template>
  <button
    type="button"
    class="close-button"
    aria-label="Close"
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
  background: v.$color-dark-background-x;
  font-size: 24px;
  border-radius:  v.$radius-md;

  &:hover{
    min-width: 44px;
    min-height: 44px;
    background: v.$color-primary;
    font-size: 20px;
    color: v.$color-white;
    border: 1px solid white;
  }
  
}
</style>
