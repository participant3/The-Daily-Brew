<script setup lang="ts">
import { computed } from "vue";
import { translate } from "../../../utils/i18n";
import type { ProductCategory } from "../../types/product";
import SearchBar from "../molecules/search-bar.vue";
import CategorySidePanel from "./category-side-panel.vue";

const query = defineModel<string>("query", { required: true });
const category = defineModel<ProductCategory | "all">("category", { required: true });

const categories = computed<{ id: ProductCategory | "all"; label: string }[]>(() => [
  { id: "all", label: translate("category_panel.app_products") },
  { id: "coffee", label: translate("category_panel.coffee") },
  { id: "tea", label: translate("category_panel.tea") },
  { id: "pastries", label: translate("category_panel.pastries") },
]);
</script>

<template>
  <div class="menu-filters">
    <CategorySidePanel v-model="category" :categories="categories" />
    <SearchBar
      v-model="query"
      class="menu-filters__search"
      :label="translate('menu_section.search_label')"
      :placeholder="translate('menu_section.search_bar')"
      :clear-label="translate('menu_section.clear_search')"
    />
  </div>
</template>

<style scoped lang="scss">
@use "../../styles/variables" as v;

.menu-filters {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(8px, 2vw, #{v.$spacing-md});

  &__search {
    flex: 1 1 auto;
    min-width: 0;
    max-width: 440px;
  }
}

@media (max-width: 500px) {
  .menu-filters .menu-filters__search {
    padding-inline: v.$spacing-sm;
  }
}
</style>
