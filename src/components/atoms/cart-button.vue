// this is the button I used for cart

<script setup lang="ts">
import { Menu } from "lucide-vue-next";

defineProps<{ label: string }>();
</script>

<template>
  <button type="button" class="cart-button">
    <slot name = "icon">
      <Menu :size="18" aria-hidden="true" />
    </slot>
    {{ label }}
  </button>
</template>

<style scoped lang="scss">

@use "../../styles/variables" as v;

.cart-button {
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
  box-shadow: 0 2px 6px rgba(v.$color-primary, 0.4);

  &:hover{
    background: v.$color-cream;
   
}
}




</style>
