<script setup lang="ts">
import { computed, ref, onMounted } from "vue";
import { toast } from "vue3-toastify";
import "vue3-toastify/dist/index.css";
import { translate } from "../../utils/i18n";
import Snowfall from "../components/atoms/snowfall.vue";
import MenuFilters from "../components/organisms/menu-filters.vue";
import OrderCart from "../components/organisms/order-cart.vue";
import ProductGrid from "../components/organisms/product-grid.vue";
import { getProducts } from "../services/product-service";
import type { Product, ProductCategory } from "../types/product";
import { store } from "../../stores/auth-store";

const products = ref<Product[]>([]);
const loading = ref(true);
const errorMessage = ref("");
const searchQuery = ref("");
const selectedCategory = ref<ProductCategory | "all">("all");
const isCartOpen = ref(false);
const cartQuantities = ref(new Map<string, number>());

function addToCart(productId: string, quantity: number) {
  const product = products.value.find(({ id }) => id === productId);
  const newQuantity = (cartQuantities.value.get(productId) ?? 0) + quantity;

  if (!product || quantity < 1 || newQuantity > product.availableQuantity) {
    return;
  }

  cartQuantities.value.set(productId, newQuantity);
  isCartOpen.value = true;
}

function placeOrder() {
  const user = store.state.user;

  if (cartQuantities.value.size === 0) return;

  for (const product of products.value) {
    const quantity = cartQuantities.value.get(product.id) ?? 0;

    product.availableQuantity = product.availableQuantity - quantity;
  }

  cartQuantities.value.clear();
  isCartOpen.value = false;

  toast.success(translate("product_order.confirmation"), {
    position: toast.POSITION.TOP_RIGHT,
    autoClose: 4000,
    hideProgressBar: true,
  });
}

const allAvailableProducts = computed(() =>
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
  allAvailableProducts.value
    .filter((product) => cartQuantities.value.has(product.id))
    .map((product) => ({
      product: product,
      quantity: cartQuantities.value.get(product.id) ?? 0,
    })),
);

const cartCount = computed(() =>
  cartItems.value.reduce((sum, item) => sum + item.quantity, 0),
);

// Search feature
const filteredProducts = computed(() => {
  const query = searchQuery.value.trim().toLowerCase();
  return allAvailableProducts.value
    .filter(
      (product) =>
        (selectedCategory.value === "all" ||
          product.category === selectedCategory.value) &&
        product.name.toLowerCase().includes(query),
    )
    .map((product) => ({
      ...product,
      availableQuantity:
        product.availableQuantity - (cartQuantities.value.get(product.id) ?? 0),
    }));
});

async function loadProducts() {
  loading.value = true;
  errorMessage.value = "";

  try {
    products.value = await getProducts();
  } catch (error) {
    errorMessage.value = "Unable to load products.";
    console.error(error);
  } finally {
    loading.value = false;
  }
}

onMounted(loadProducts);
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
        :cart-count="cartCount"
        @open-cart="isCartOpen = true"
      />
    </header>

    <p v-if="loading" class="menu__status" role="status">Loading the menu…</p>
    <div v-else-if="errorMessage" class="menu__status">
      <p role="alert">{{ errorMessage }}</p>
      <button type="button" @click="loadProducts">Try again</button>
    </div>
    <p v-else-if="!products.length" class="menu__status" role="status">
      No products are currently available.
    </p>
    <p v-else-if="!filteredProducts.length" class="menu__status" role="status">
      No products match your filters.
    </p>
    <ProductGrid v-else :products="filteredProducts" @place-order="addToCart" />
    <OrderCart
      :is-open="isCartOpen"
      :items="cartItems"
      @closed="isCartOpen = false"
      @place-order="placeOrder"
      @remove-item="cartQuantities.delete($event)"
    />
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
