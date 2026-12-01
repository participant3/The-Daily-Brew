<script setup lang="ts">
import { computed, ref, onMounted } from "vue";
import { translate } from "../../utils/i18n";
import Snowfall from "../components/atoms/snowfall.vue";
import CategorySidePanel from "../components/organisms/category-side-panel.vue";
import ProductGrid from "../components/organisms/product-grid.vue";
import SearchBar from "../components/organisms/search-bar.vue";
import { getProducts } from "../services/product-service";
import type { Product, ProductCategory } from "../types/product";

const categoryIds: ProductCategory[] = ["coffee", "tea", "pastries"];
const categories = computed(() => [
  { id: "all" as const, label: translate("menu_section.all_products") },
  ...categoryIds.map((id) => {
    const label = translate(`descriptor_words.${id}`).toLowerCase();
    return { id, label: label.charAt(0).toUpperCase() + label.slice(1) };
  }),
]);

const products = ref<Product[]>([]);
const loading = ref(true);
const loadFailed = ref(false);
const searchQuery = ref("");
const selectedCategory = ref<ProductCategory | "all">("all");

const localizedProducts = computed(() =>
  products.value.map((product) => {
    if (!product.key) return product;

    const translationKey = `products.${product.key}`;
    return {
      ...product,
      name: translate(`${translationKey}.name`, product.name),
      description: translate(`${translationKey}.description`, product.description),
    };
  }),
);

const filteredProducts = computed(() => {
  const query = searchQuery.value.trim().toLowerCase();
  return localizedProducts.value.filter(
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
    loadFailed.value = true;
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
      <h1>{{ translate("menu_section.our_menu") }}</h1>

      <div class="menu__filters">
        <CategorySidePanel
          v-model="selectedCategory"
          :categories="categories"
        />
        <SearchBar
          v-model="searchQuery"
          class="menu__search"
          :label="translate('menu_section.search_label')"
          :placeholder="translate('menu_section.search_bar')"
          :clear-label="translate('menu_section.clear_search')"
        />
      </div>
    </header>

    <p v-if="loading" class="menu__status" role="status">
      {{ translate("menu_section.loading") }}
    </p>
    <p v-else-if="loadFailed" class="menu__status" role="alert">
      {{ translate("menu_section.load_error") }}
    </p>
    <p v-else-if="!products.length" class="menu__status" role="status">
      {{ translate("menu_section.no_products") }}
    </p>
    <p v-else-if="!filteredProducts.length" class="menu__status" role="status">
      {{ translate("menu_section.no_matches") }}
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
