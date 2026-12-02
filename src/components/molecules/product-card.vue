<script setup lang="ts">
import { computed, ref } from "vue";
import type { Product } from "../../types/product";
import { translate } from "../../../utils/i18n";
import SubmitButton from "../atoms/submit-button.vue";
import QuantitySelector from "./quantity-selector.vue";

const props = defineProps<{
  product: Product;
  placedQuantity?: number;
}>();
const emit = defineEmits<{ placeOrder: [quantity: number] }>();
const requestedQuantity = ref(1);
const quantity = computed({
  get: () => Math.min(requestedQuantity.value, props.product.availableQuantity),
  set: (value) => { requestedQuantity.value = value; },
});

function placeOrder() {
  if (quantity.value < 1) return;
  emit("placeOrder", quantity.value);
  requestedQuantity.value = 1;
}
</script>

<template>
  <article class="product-card">
    <img class="product-card__image" :src="product.image" />
    <div class="product-card__labels">
      <span class="product-card__category">
        {{ translate(`descriptor_words.${product.category}`, product.category) }}
      </span>
      <span v-if="product.bestSeller" class="product-card__badge">
        {{ translate("descriptor_words.best_seller") }}
      </span>
    </div>

    <h2 class="product-card__name">{{ product.name }}</h2>
    <p class="product-card__description">{{ product.description }}</p>

    <footer class="product-card__footer">
      <strong class="product-card__price"
        >RM {{ product.price.toFixed(2) }}</strong
      >
      <span
        :class="
          product.availableQuantity === 0
            ? 'product-card__sold'
            : 'product-card__available'
        "
      >
        {{
          product.availableQuantity === 0
            ? translate("descriptor_words.sold_out")
            : `${product.availableQuantity} ${translate(
                product.availableQuantity === 1
                  ? "descriptor_words.available_one"
                  : "descriptor_words.available",
              )}`
        }}
      </span>
    </footer>

    <form class="product-card__order" @submit.prevent="placeOrder">
      <QuantitySelector v-model="quantity" :max="product.availableQuantity" />
      <SubmitButton :disabled="quantity < 1">
        {{ translate("product_order.place_order") }}
      </SubmitButton>
    </form>
    <div role="status">
      <p v-if="placedQuantity" class="product-card__confirmation">
        {{ translate("product_order.confirmation") }} · {{ placedQuantity }} × {{ product.name }}
      </p>
    </div>
  </article>
</template>

<style scoped lang="scss">
@use "../../styles/variables" as v;

.product-card {
  display: flex;
  flex-direction: column;
  padding: v.$spacing-lg;
  border: 1px solid #e7dbce;
  border-radius: v.$radius-lg;
  background: v.$color-white;
  box-shadow: 0 4px 14px rgba(v.$color-primary, 0.06);
  overflow-wrap: anywhere;
  transition:
    transform 180ms ease,
    box-shadow 180ms ease;

  &__available {
    color: green;
  }

  &__sold {
    color: rgb(160, 26, 26);
  }
}

@media (hover: hover) {
  .product-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 24px rgba(v.$color-primary, 0.18);
  }
}

@media (prefers-reduced-motion: reduce) {
  .product-card {
    transition: none;
  }
}

.product-card__labels,
.product-card__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: v.$spacing-xl;
}

.product-card__labels {
  margin-bottom: v.$spacing-md;
  font-size: 12px;
}

.product-card__category {
  color: #71533d;
  font-weight: bold;
  letter-spacing: 1px;
  text-transform: uppercase;
}

.product-card__badge {
  padding: v.$spacing-xs v.$spacing-sm;
  border-radius: v.$radius-md;
  background: #f4e8d7;
}

.product-card__name {
  margin-bottom: v.$spacing-sm;
  font-size: 24px;
  line-height: 1.2;
}

.product-card__description {
  margin-bottom: v.$spacing-lg;
  color: #6b584b;
  font-size: 14px;
  line-height: 1.55;
}

.product-card__footer {
  margin-top: auto;
  padding-top: v.$spacing-md;
  border-top: 1px solid #e7dbce;
}

.product-card__price {
  font-size: 18px;
}

.product-card__stock {
  color: #6b584b;
  font-size: 12px;
}

.product-card__order {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: v.$spacing-sm;
  margin-top: v.$spacing-md;

  > button {
    flex: 1;
  }
}

.product-card__confirmation {
  margin-top: v.$spacing-sm;
  color: v.$color-primary;
  font-size: 14px;
}

.product-card__image {
  margin-bottom: v.$spacing-md;
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 8px;
}
</style>
