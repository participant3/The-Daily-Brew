<script setup lang="ts">
import { computed, ref, onMounted } from "vue";
import Snowfall from "../components/atoms/snowfall.vue";
import CategorySidePanel from "../components/organisms/category-side-panel.vue";
import ProductGrid from "../components/organisms/product-grid.vue";
import SearchBar from "../components/organisms/search-bar.vue";
import { getProducts } from "../services/product-service";
import type { Product, ProductCategory } from "../types/product";

const categories: { id: ProductCategory | "all"; label: string }[] = [
  { id: "all", label: "All Products" },
  { id: "coffee", label: "Coffee" },
  { id: "tea", label: "Tea" },
  { id: "pastries", label: "Pastries" },
];

const products = ref<Product[]>([]);
const loading = ref(true);
const errorMessage = ref("");
const searchQuery = ref("");
const selectedCategory = ref<ProductCategory | "all">("all");

const filteredProducts = computed(() => {
  const query = searchQuery.value.trim().toLowerCase();
  return products.value.filter(
    (product) =>
      (selectedCategory.value === "all" ||
        product.category === selectedCategory.value) &&
      product.name.toLowerCase().includes(query),
  );
});

onMounted(async () => {
  try {
    // load products
    products.value = await getProducts();
  } catch (error) {
    //handle the errors
    errorMessage.value = "Unable to load products.";
    console.error(error);
  }
  //stop loading
  loading.value = false; // runs the code whether or not the request is successful or fails
});
</script>

<template>
  <main class="menu">
    <Snowfall />
    <header class="menu__header">
      <h1>Our Menu</h1>

      <div class="menu__filters">
        <CategorySidePanel
          v-model="selectedCategory"
          :categories="categories"
        />
        <SearchBar
          v-model="searchQuery"
          class="menu__search"
          label="Search the menu"
          placeholder="Search coffee, tea and pastries"
        />
      </div>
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
    <ProductGrid v-else :products="filteredProducts" />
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
  padding-bottom: v.$spacing-lg;
  margin-bottom: v.$spacing-xl;
  border-bottom: 1px solid v.$color-cream;
  text-align: center;
}

.menu__header h1 {
  font-size: 48px;
  line-height: 1.1;
}

.menu__filters {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: v.$spacing-md;
  margin-top: v.$spacing-lg;
}

.menu__search {
  flex: 1 1 260px;
  max-width: 440px;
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
