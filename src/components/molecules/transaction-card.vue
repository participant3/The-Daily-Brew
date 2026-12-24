<script setup lang="ts">
import { computed } from "vue";
import { language, translate } from "../../../utils/i18n";
import { getOrderSubtotal, getOrderTax } from "../../../utils/order-totals";
import type { Order } from "../../types/order";

const props = defineProps<{ order: Order }>();

const amounts = computed(() => {
  const { order } = props;
  if (order.taxAmount !== undefined) {
    return { tax: order.taxAmount, total: order.totalAmount };
  }

  // Older orders saved only the subtotal.
  const subtotal = getOrderSubtotal(order.items);
  const tax = getOrderTax(subtotal);
  return { tax: tax / 100, total: (subtotal + tax) / 100 };
});

function formatPrice(ringgit: number) {
  return `RM ${ringgit.toFixed(2)}`;
}
</script>

<template>
  <article class="transaction-card">
    <h3>
      <time :datetime="order.date">
        {{ new Date(order.date).toLocaleDateString(language) }}
      </time>
    </h3>

    <ul class="transaction-card__items">
      <li v-for="item in order.items" :key="item.productId">
        <span>{{ item.quantity }} × {{ item.name }}</span>
        <span>{{ formatPrice(item.price) }} {{ translate("profile.each") }}</span>
      </li>
    </ul>

    <p class="transaction-card__tax">
      <span>{{ translate("product_order.tax") }} (6%)</span>
      <span>{{ formatPrice(amounts.tax) }}</span>
    </p>

    <p class="transaction-card__total">
      <span>{{ translate("profile.order_total") }}</span>
      <strong>{{ formatPrice(amounts.total) }}</strong>
    </p>
  </article>
</template>

<style scoped lang="scss">
@use "../../styles/variables" as v;

.transaction-card {
  padding: v.$spacing-md;
  border: 1px solid v.$color-secondary;
  border-radius: v.$radius-lg;
  background: v.$color-cream;
  color: v.$color-primary;

  h3 {
    margin: 0;
  }

  &__items {
    display: grid;
    gap: v.$spacing-sm;
    padding: 0;
    margin: v.$spacing-md 0;
    list-style: none;
  }

  &__items li,
  &__tax,
  &__total {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: v.$spacing-xs v.$spacing-md;
  }

  &__tax {
    margin-bottom: v.$spacing-sm;
  }

  &__total {
    margin: 0;
    padding-top: v.$spacing-sm;
    border-top: 1px solid v.$color-secondary;
  }
}
</style>
