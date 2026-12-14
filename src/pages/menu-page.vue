<script setup lang="ts">
import { computed, ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { toast } from "vue3-toastify";
import "vue3-toastify/dist/index.css";
import { translate } from "../../utils/i18n";
import { getOrderSubtotal, getOrderTax } from "../../utils/order-totals";
import Snowfall from "../components/atoms/snowfall.vue";
import MenuFilters from "../components/organisms/menu-filters.vue";
import OrderCart from "../components/organisms/order-cart.vue";
import ProductGrid from "../components/organisms/product-grid.vue";
import { getProducts } from "../services/product-service";
import type { Product, ProductCategory } from "../types/product";
import type { Order } from "../types/order";
import { cartStore } from "../../stores/cart-store";
import { orderStore } from "../../stores/order-store";
import { store } from "../../stores/auth-store";

const router = useRouter();
const products = ref<Product[]>([]);
const loading = ref(true);
const errorMessage = ref("");
const searchQuery = ref("");
const selectedCategory = ref<ProductCategory | "all">("all");
const isCartOpen = ref(false);
const isPlacingOrder = ref(false);

// Get the quantity of a product in the cart
function getCartQuantity(productId: string) {
  const item = cartStore.state.cartItems.find(
    (item) => item.productId === productId,
  );
  return item?.quantity ?? 0;
}

// Calculate remaining product availability
function getAvailableQuantity(product: Product) {
  const purchasedQuantity = orderStore.getters.getPurchasedQuantity(product.id);
  return Math.max(0, product.availableQuantity - purchasedQuantity);
}

// Add a product to the cart
function addToCart(productId: string, quantity: number) {
  const product = products.value.find((product) => product.id === productId);

  if (!product || !Number.isInteger(quantity) || quantity < 1) return;
  if (isPlacingOrder.value) return;

  const currentQuantity = getCartQuantity(productId);

  if (currentQuantity + quantity > getAvailableQuantity(product)) return;

  cartStore.commit("addToCart", {
    productId: product.id,
    name: product.name,
    price: product.price,
    quantity,
  });
  cartStore.dispatch("saveCart");
  // opens the cart
  isCartOpen.value = true;
}

// Remove a product from the cart
function removeFromCart(productId: string) {
  if (isPlacingOrder.value) return;
  cartStore.commit("removeItem", productId);
  cartStore.dispatch("saveCart");
}

// Place an order
async function placeOrder() {
  if (isPlacingOrder.value) return;
  const user = store.state.user;
  if (!user) {
    isCartOpen.value = false;
    toast.info("Please sign in to place an order.");
    store.commit("setAuthMode", "sign-in");

    return;
  }

  if (cartStore.state.cartItems.length === 0) return;

  if (
    loading.value ||
    errorMessage.value ||
    cartItems.value.length !== cartStore.state.cartItems.length ||
    cartItems.value.some(
      ({ product, quantity }) =>
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        quantity > getAvailableQuantity(product),
    )
  ) {
    toast.error("Please check your cart and product availability.");
    return;
  }

  const items = cartItems.value.map(({ product, quantity }) => ({
    productId: product.id,
    name: product.name,
    price: product.price,
    quantity,
  }));
  const subtotal = getOrderSubtotal(items);
  const tax = getOrderTax(subtotal);

  const order: Order = {
    id: crypto.randomUUID(),
    userID: user.id,
    date: new Date().toISOString(),

    items,
    taxAmount: tax / 100,
    totalAmount: (subtotal + tax) / 100,
  };

  isPlacingOrder.value = true;

  try {
    await orderStore.dispatch("saveOrder", order);
  } catch (error) {
    toast.error("Unable to save your order.");
    console.error(error);
    isPlacingOrder.value = false;
    return;
  }

  cartStore.commit("clearCart");
  isCartOpen.value = false;

  try {
    await cartStore.dispatch("saveCart");

    toast.success(translate("product_order.confirmation"), {
      position: toast.POSITION.TOP_RIGHT,
      autoClose: 4000,
      hideProgressBar: true,
    });
  } catch (error) {
    toast.error("Order saved, but unable to update the saved cart.");
    console.error(error);
  } finally {
    isPlacingOrder.value = false;
  }

  await router.push({ name: "home" });
}

// Translate product information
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

// Retrieve products currently in the cart
const cartItems = computed(() =>
  allAvailableProducts.value
    .filter((product) => getCartQuantity(product.id) > 0)
    .map((product) => ({
      product: product,
      quantity: getCartQuantity(product.id),
    })),
);

// Calculate the total number of items in the cart
const cartCount = computed(() =>
  cartStore.state.cartItems.reduce((sum, item) => sum + item.quantity, 0),
);

// Search and category filtering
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
      availableQuantity: Math.max(
        0,
        getAvailableQuantity(product) - getCartQuantity(product.id),
      ),
    }));
});

// Fetch products from the API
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

onMounted(
  
  
  loadProducts);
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
        :cart-open="isCartOpen"
        @toggle-cart="isCartOpen = !isCartOpen"
      />
    </header>

    <div class="menu__layout" :class="{ 'menu__layout--cart-open': isCartOpen }">
      <OrderCart
        v-if="isCartOpen"
        class="menu__cart"
        :items="cartItems"
        @closed="isCartOpen = false"
        @place-order="placeOrder"
        @remove-item="removeFromCart"
      />

      <div class="menu__products">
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
      </div>
    </div>
  </main>
</template>

<style scoped lang="scss">
@use "../styles/variables" as v;

.menu {
  max-width: 980px;
  margin-inline: auto;
  padding: 48px v.$spacing-lg 64px;
}

.menu__layout {
  display: grid;
  gap: v.$spacing-lg;
  align-items: start;
}

.menu__products {
  min-width: 0;
}

@media (min-width: 960px) {
  .menu:has(.menu__layout--cart-open) {
    max-width: 1280px;
  }

  .menu__layout--cart-open {
    grid-template-columns: minmax(0, 1fr) minmax(320px, 32%);
    grid-template-areas: "products cart";
  }

  .menu__layout--cart-open .menu__products {
    grid-area: products;
  }

  .menu__cart {
    grid-area: cart;
  }

  .menu__layout--cart-open :deep(.product-grid) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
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
