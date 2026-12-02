<script setup lang="ts">
import { Minus, Plus } from "lucide-vue-next";
import { translate } from "../../../utils/i18n";

defineProps<{ max: number }>();
const quantity = defineModel<number>({ required: true });
</script>

<template>
  <div class="quantity-selector" role="group" :aria-label="translate('product_order.quantity')">
    <button
      type="button"
      :aria-label="translate('product_order.decrease')"
      :disabled="quantity <= 1"
      @click="quantity--"
    >
      <Minus :size="16" aria-hidden="true" />
    </button>
    <output aria-live="polite">{{ quantity }}</output>
    <button
      type="button"
      :aria-label="translate('product_order.increase')"
      :disabled="quantity >= max"
      @click="quantity++"
    >
      <Plus :size="16" aria-hidden="true" />
    </button>
  </div>
</template>

<style scoped lang="scss">
@use "../../styles/variables" as v;

.quantity-selector {
  display: inline-flex;
  align-items: center;
  border: 1px solid v.$color-secondary;
  border-radius: v.$radius-md;
  color: v.$color-primary;

  button {
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    border: 0;
    border-radius: v.$radius-sm;
    background: transparent;
    color: inherit;

    &:enabled:hover {
      background: v.$color-cream;
    }

    &:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }
  }

  output {
    min-width: 2ch;
    text-align: center;
  }
}
</style>
