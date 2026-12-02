<script setup lang="ts">
import { computed, useTemplateRef } from "vue";
import { translate } from "../../../utils/i18n";
import type { Product } from "../../types/product";
import ExploreButton from "../atoms/explore-button.vue";
import SectionDivider from "../atoms/section-divider.vue";
import ModalDialog from "../molecules/modal-dialog.vue";

const props = defineProps<{
  items: { product: Product; quantity: number }[];
  orderPlaced: boolean;
}>();
const emit = defineEmits<{ placeOrder: [] }>();
const panel = useTemplateRef<InstanceType<typeof ModalDialog>>("panel");
const lines = computed(() =>
  props.items.map((item) => {
    const unitPrice = Math.round(item.product.price * 100);
    return { ...item, unitPrice, subtotal: unitPrice * item.quantity };
  }),
);
const total = computed(() => lines.value.reduce((sum, line) => sum + line.subtotal, 0));

function formatPrice(cents: number) {
  return `RM ${(cents / 100).toFixed(2)}`;
}

function open() {
  panel.value?.open();
}

defineExpose({ open });
</script>

<template>
  <ModalDialog
    ref="panel"
    class="order-cart"
    heading-id="order-cart-title"
    :close-label="translate('product_order.close_cart')"
  >
    <template #heading>
      <h2 id="order-cart-title">{{ translate("product_order.cart") }}</h2>
    </template>

    <SectionDivider class="order-cart__divider" />
    <div class="order-cart__body">
      <ul v-if="lines.length" class="order-cart__items">
        <li v-for="line in lines" :key="line.product.id" class="order-cart__item">
          <div>
            <strong>{{ line.product.name }}</strong>
            <p>{{ line.quantity }} × {{ formatPrice(line.unitPrice) }}</p>
          </div>
          <strong>{{ formatPrice(line.subtotal) }}</strong>
        </li>
      </ul>
      <p v-else-if="!orderPlaced">{{ translate("product_order.empty_cart") }}</p>
      <div role="status">
        <p v-if="orderPlaced">{{ translate("product_order.confirmation") }}</p>
      </div>
    </div>

    <footer class="order-cart__footer">
      <SectionDivider class="order-cart__divider" />
      <div class="order-cart__total">
        <strong>{{ translate("product_order.total") }}</strong>
        <strong>{{ formatPrice(total) }}</strong>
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

dialog.order-cart {
  --modal-width: 400px;
  --modal-padding: #{v.$spacing-lg};

  inset: 0 0 0 auto;
  margin: 0;
  height: 100dvh;
  max-height: none;
  width: min(var(--modal-width), 100%);
  max-width: 100%;
  border-radius: v.$radius-lg 0 0 v.$radius-lg;
  background: rgba(v.$color-background-panel, 1);

  &[open] {
    display: flex;
    flex-direction: column;
  }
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

  > strong {
    flex-shrink: 0;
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
  .order-cart[open] {
    animation: slide-in 220ms ease-out;
  }

  @keyframes slide-in {
    from { transform: translateX(100%); }
  }
}
</style>
