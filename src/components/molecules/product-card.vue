<script setup lang="ts">
import { computed, ref } from "vue";
import type { Product } from "../../types/product";
import { translate } from "../../../utils/i18n";
import SubmitButton from "../atoms/submit-button.vue";
import QuantitySelector from "./quantity-selector.vue";

const props = defineProps<{
  product: Product;
}>();

const emit = defineEmits<{ placeOrder: [quantity: number] }>();

const quantity = ref(1);

const isSoldOut = computed(() => props.product.availableQuantity === 0);

const stockLabel = computed(() => {
  const stock = props.product.availableQuantity;

  if (stock === 0) {
    return translate("descriptor_words.sold_out");
  }

  if (stock === 1) {
    return `${stock} ${translate("descriptor_words.available_one")}`;
  }

  return `${stock} ${translate("descriptor_words.available")}`;
});

function placeOrder() {
  if (quantity.value < 1 || quantity.value > props.product.availableQuantity) {
    return;
  }

  emit("placeOrder", quantity.value);
  quantity.value = 1;
}
</script>

<template>
  <article class="product-card">
    <span v-if="product.bestSeller" class="product-card__badge">
        ⭐ {{ translate("descriptor_words.best_seller") }}
    </span>
    <img class="product-card__image" :src="product.image" :alt="product.name" />

    <div class="product-card__labels">
    </div>

    <h2 class="product-card__name">{{ product.name }}</h2>

    <p class="product-card__description">
      {{ product.description }}
    </p>

    <footer class="product-card__footer">
      <strong class="product-card__price">
        RM {{ product.price.toFixed(2) }}
      </strong>

      <span :class="isSoldOut ? 'product_sold' : 'product_available'">
        {{ stockLabel }}
      </span>
    </footer>

    <form class="product-card__order" @submit.prevent="placeOrder">
      <QuantitySelector v-model="quantity" :max="product.availableQuantity" />

      <SubmitButton
        :disabled="quantity < 1 || quantity > product.availableQuantity"
      >
        {{ translate("product_order.add_cart") }}
      </SubmitButton>
    </form>
  </article>
</template>

<style scoped lang="scss">
@use "../../styles/variables" as v;

.product-card {
  position: relative;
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

    .product_available {
      color: green;
      font-size: 14px
    }


    .product_sold {
      color: rgb(160, 26, 26);
      font-size: 14px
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
  position: absolute;
  top: 30px;
  right: 30px;
  z-index: 1;
  padding: 3px 12px;
  border-radius: 20px;
  background-color: v.$color-brown;
  color: v.$color-white;
  font-size: 12px;
  font-weight: 600;
}

.product-card__name {
  margin-bottom: v.$spacing-sm;
  font-size: 24px;
  line-height: 1.2;
}

.product-card__description {
  margin-bottom: v.$spacing-lg;
  color: #6b584b;
  font-size: 13px;
  line-height: 1.55;
}

.product-card__footer {
  margin-top: auto;
  padding-top: v.$spacing-md;
  border-top: 1px solid #e7dbce;
}

.product-card__price {
  font-size: 14px;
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

.product-card__image {
  margin-bottom: v.$spacing-md;
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 8px;
}
</style>
