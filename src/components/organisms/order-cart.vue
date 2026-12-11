<script setup lang="ts">
import { Trash2 } from "lucide-vue-next";
import { computed } from "vue";
import { language, translate } from "../../../utils/i18n";
import { getOrderTax } from "../../../utils/order-totals";
import type { Product } from "../../types/product";
import ExploreButton from "../atoms/explore-button.vue";
import SectionDivider from "../atoms/section-divider.vue";
import ModalDialog from "../molecules/modal-dialog.vue";

const props = defineProps<{
  isOpen: boolean;
  items: { product: Product; quantity: number }[];
}>();

const emit = defineEmits<{
  placeOrder: [];
  removeItem: [productId: string];
  closed: [];
}>();

const formattedDate = computed(() => {
  if (!props.isOpen) return "";

  return new Date().toLocaleDateString(language.value, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
});

const lines = computed(() =>
  props.items.map((item) => {
    const unitPrice = Math.round(item.product.price * 100);
    return { ...item, unitPrice, subtotal: unitPrice * item.quantity };
  }),
);

const total = computed(() => {
  let sum = 0;
  for (const line of lines.value) {
    sum = sum + line.subtotal;
  }
  return sum;
});

const tax = computed(() => {
  return getOrderTax(total.value);
});

const amountToPay = computed(() => {
  return total.value + tax.value;
});

function formatPrice(cents: number) {
  return `RM ${(cents / 100).toFixed(2)}`;
}
</script>

<template>
  <ModalDialog
    class="order-cart-drawer"
    :is-open="props.isOpen"
    :title="translate('product_order.cart')"
    :close-label="translate('product_order.close_cart')"
    @closed="emit('closed')"
  >
    <p class="order-cart__date">{{ formattedDate }}</p>
    <SectionDivider class="order-cart__divider" />

    <div class="order-cart__body">
      <ul v-if="lines.length" class="order-cart__items">
        <li
          v-for="line in lines"
          :key="line.product.id"
          class="order-cart__item"
        >
          <div>
            <strong>{{ line.product.name }}</strong>
            <p>{{ line.quantity }} × {{ formatPrice(line.unitPrice) }}</p>
          </div>

          <div class="order-cart__item-actions">
            <strong>{{ formatPrice(line.subtotal) }}</strong>

            <button
              type="button"
              class="order-cart__remove"
              :aria-label="`${translate('product_order.remove_item')}: ${line.product.name}`"
              @click="emit('removeItem', line.product.id)"
            >
              <Trash2 :size="18" aria-hidden="true" />
            </button>
          </div>
        </li>
      </ul>

      <p v-else>
        {{ translate("product_order.empty_cart") }}
      </p>
    </div>

    <footer class="order-cart__footer">
      <SectionDivider class="order-cart__divider" />

      <div class="order-cart__total">
        <span>{{ translate("product_order.subtotal") }}</span>
        <span>{{ formatPrice(total) }}</span>
      </div>

      <div class="order-cart__total">
        <span>{{ translate("product_order.tax") }} (6%)</span>
        <span>{{ formatPrice(tax) }}</span>
      </div>

      <SectionDivider class="order-cart__divider" />

      <div class="order-cart__total">
        <strong>{{ translate("product_order.total") }}</strong>
        <strong aria-live="polite">
          {{ formatPrice(amountToPay) }}
        </strong>
      </div>

      <ExploreButton
        class="order-cart__checkout"
        type="button"
        :text="translate('product_order.place_order')"
        :disabled="!lines.length"
        @click="emit('placeOrder')"
      />
    </footer>
  </ModalDialog>
</template>

<style scoped lang="scss">
@use "../../styles/variables" as v;

.order-cart-drawer {
  --side-drawer-background: #efe2ca;
  box-shadow: -8px 0 28px rgba(v.$color-primary, 0.5);
}

:deep(.order-cart) {
  --modal-width: 400px;
  --modal-padding: #{v.$spacing-lg};

  position: absolute;
  top: 0;
  right: 0;
  margin: 0;
  height: 100dvh;
  max-height: none;
  width: min(var(--modal-width), 100%);
  max-width: 100%;
  box-sizing: border-box;
  border-radius: v.$radius-lg 0 0 v.$radius-lg;

  display: flex;
  flex-direction: column;
}

.order-cart__date {
  margin-top: v.$spacing-xs;
  font-size: 14px;
}

.order-cart__divider {
  flex-shrink: 0;
  margin: v.$spacing-md 0;
}

.order-cart__body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
}

.order-cart__items {
  display: grid;
  gap: v.$spacing-sm;
  list-style: none;
}

.order-cart__item,
.order-cart__total {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: v.$spacing-sm;
}

.order-cart__item {
  padding: v.$spacing-sm v.$spacing-md;
  border-radius: v.$radius-md;
  background: v.$color-white;
  overflow-wrap: anywhere;

  p {
    margin-top: v.$spacing-xs;
    font-size: 14px;
  }
}

.order-cart__item-actions {
  display: flex;
  flex-shrink: 0;
  gap: v.$spacing-xs;
}

.order-cart__remove {
  display: grid;
  place-items: center;
  min-width: 44px;
  min-height: 44px;
  border: 0;
  border-radius: v.$radius-md;
  background: transparent;
  color: #a01a1a;

  &:hover,
  &:focus-visible {
    background: #fbeaea;
  }
}

.order-cart__checkout {
  width: 100%;
  margin-top: v.$spacing-md;
  padding-inline: v.$spacing-md;

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
    box-shadow: none;
  }
}

@media (prefers-reduced-motion: no-preference) {
  :deep(.order-cart) {
    animation: slide-in 220ms ease-out;
  }

  @keyframes slide-in {
    from {
      transform: translateX(100%);
    }
  }
}
</style>
