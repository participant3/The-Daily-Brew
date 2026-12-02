<script setup lang="ts">
import { ShoppingCart } from "lucide-vue-next";
import { computed, ref, onMounted, useTemplateRef } from "vue";
import { translate } from "../../utils/i18n";
import MenuTriggerButton from "../components/atoms/menu-trigger-button.vue";
import Snowfall from "../components/atoms/snowfall.vue";
import MenuFilters from "../components/organisms/menu-filters.vue";
import OrderCart from "../components/organisms/order-cart.vue";
import ProductGrid from "../components/organisms/product-grid.vue";
import { getProducts } from "../services/product-service";
import type { Product, ProductCategory } from "../types/product";

const products = ref<Product[]>([]);
const loading = ref(true);
const errorMessage = ref("");
const searchQuery = ref("");
const selectedCategory = ref<ProductCategory | "all">("all");
const cart = useTemplateRef<InstanceType<typeof OrderCart>>("cart");
const cartQuantities = ref(new Map<string, number>());
const orderPlaced = ref(false);

function addToCart(productId: string, quantity: number) {
  const product = products.value.find(({ id }) => id === productId);
  const newQuantity = (cartQuantities.value.get(productId) ?? 0) + quantity;
  if (!product || !Number.isInteger(quantity) || quantity < 1 || newQuantity > product.availableQuantity) {
    return;
  }

  cartQuantities.value.set(productId, newQuantity);
  orderPlaced.value = false;
  cart.value?.open();
}

function placeOrder() {
  if (!cartQuantities.value.size) return;

  for (const product of products.value) {
    product.availableQuantity -= cartQuantities.value.get(product.id) ?? 0;
  }
  cartQuantities.value.clear();
  orderPlaced.value = true;
}

const localizedProducts = computed(() =>
  products.value.map((product) => {
    if (!product.key) return product;

    const key = `products.${product.key}`;
    return {
      ...product,
      name: translate(`${key}.name`, product.name),
      description: translate(`${key}.description`, product.description),
    };
  }),
);

const cartItems = computed(() =>
  localizedProducts.value.flatMap((product) => {
    const quantity = cartQuantities.value.get(product.id);
    return quantity ? [{ product, quantity }] : [];
  }),
);
const cartCount = computed(() => cartItems.value.reduce((sum, item) => sum + item.quantity, 0));

const filteredProducts = computed(() => {
  const query = searchQuery.value.trim().toLowerCase();
  return localizedProducts.value
    .filter(
      (product) =>
        (selectedCategory.value === "all" ||
          product.category === selectedCategory.value) &&
        product.name.toLowerCase().includes(query),
    )
    .map((product) => ({
      ...product,
      availableQuantity: product.availableQuantity - (cartQuantities.value.get(product.id) ?? 0),
    }));
});

onMounted(async () => {
  try {
    products.value = await getProducts();
  } catch (error) {
    errorMessage.value = "Unable to load products.";
    console.error(error);
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <main class="menu">
    <Snowfall />
    <header class="menu__header">
      <h1>{{ translate("descriptor_words.our_menu") }}</h1>

      <MenuFilters
        v-model:category="selectedCategory"
        v-model:query="searchQuery"
        class="menu__filters"
      />
      <MenuTriggerButton
        class="menu__cart"
        :label="`${translate('product_order.view_cart')} (${cartCount})`"
        aria-haspopup="dialog"
        @click="cart?.open()"
      >
        <template #icon><ShoppingCart :size="18" aria-hidden="true" /></template>
      </MenuTriggerButton>
    </header>

    <p v-if="loading" class="menu__status" role="status">Loading the menu…</p>
    <p v-else-if="errorMessage" class="menu__status" role="alert">
      {{ errorMessage }}
    </p>
    <p v-else-if="!products.length" class="menu__status" role="status">
      No products are currently available.
    </p>
    <p v-else-if="!filteredProducts.length" class="menu__status" role="status">
      No products match your filters.
    </p>
    <ProductGrid
      v-else
      :products="filteredProducts"
      @place-order="addToCart"
    />
    <OrderCart ref="cart" :items="cartItems" :order-placed="orderPlaced" @place-order="placeOrder" />
  </main>
</template>

<style scoped lang="scss">
@use "../styles/variables" as v;

.menu {
  max-width: 980px;
  margin-inline: auto;
  padding: 48px v.$spacing-lg 64px;
}

.menu__header {
  margin-bottom: v.$spacing-xl;
  text-align: center;
}

.menu__header h1 {
  font-size: 48px;
  line-height: 1.1;
}

.menu__filters {
  margin-top: v.$spacing-lg;
}

.menu__cart {
  margin-top: v.$spacing-md;
}

.menu__status {
  padding: v.$spacing-lg;
  text-align: center;
}

@media (max-width: 500px) {
  .menu {
    max-width: 368px;
    padding: v.$spacing-xl v.$spacing-md;
  }

  .menu__header h1 {
    font-size: 34px;
  }

}
</style>
