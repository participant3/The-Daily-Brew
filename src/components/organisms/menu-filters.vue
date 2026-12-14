<script setup lang="ts">
import { ShoppingCart } from "lucide-vue-next";
import { computed } from "vue";
import { translate } from "../../../utils/i18n";
import type { ProductCategory } from "../../types/product";
import MenuTriggerButton from "../atoms/menu-trigger-button.vue";
import SectionDivider from "../atoms/section-divider.vue";
import SelectableRowButton from "../atoms/selectable-row-button.vue";
import SearchBar from "../molecules/search-bar.vue";

defineProps<{ cartCount: number; cartOpen: boolean }>();
const emit = defineEmits<{ toggleCart: [] }>();
const query = defineModel<string>("query", { required: true });
const category = defineModel<ProductCategory | "all">("category", {
  required: true,
});

const categories = computed<{ id: ProductCategory | "all"; label: string }[]>(
  () => [
    { id: "all", label: translate("category_panel.app_products") },
    { id: "coffee", label: translate("category_panel.coffee") },
    { id: "tea", label: translate("category_panel.tea") },
    { id: "pastries", label: translate("category_panel.pastries") },
  ],
);
</script>

<template>
  <div class="menu-filters">
    <div class="menu-filters__toolbar">
      <SearchBar
        v-model="query"
        class="menu-filters__search"
        :label="translate('menu_section.search_label')"
        :placeholder="translate('menu_section.search_bar')"
        :clear-label="translate('menu_section.clear_search')"
      />

      <!-- View cart -->
      <MenuTriggerButton
        class="menu-filters__cart"
        :label="`${translate('product_order.view_cart')} (${cartCount})`"
        :aria-expanded="cartOpen"
        :aria-controls="cartOpen ? 'order-cart' : undefined"
        @click="emit('toggleCart')"
      >
        <template #icon
          ><ShoppingCart :size="18" aria-hidden="true"
        /></template>
      </MenuTriggerButton>
    </div>

    <SectionDivider class="menu-filters__divider" />

    <div
      class="menu-filters__categories"
      role="group"
      :aria-label="translate('menu_section.categories')"
    >
      <SelectableRowButton
        v-for="option in categories"
        :key="option.id"
        class="menu-filters__category"
        :label="option.label"
        :selected="category === option.id"
        @click="category = option.id"
      />
    </div>
  </div>
</template>

<style scoped lang="scss">
@use "../../styles/variables" as v;

.menu-filters__toolbar {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: stretch;
  gap: clamp(8px, 2vw, #{v.$spacing-md});
  max-width: 620px;
  margin-inline: auto;
}

.menu-filters__divider {
  margin-block: v.$spacing-lg;
}

.menu-filters__categories {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: v.$spacing-sm;
}

.menu-filters__categories .menu-filters__category {
  width: auto;
}

@media (max-width: 500px) {
  .menu-filters__toolbar .menu-filters__search,
  .menu-filters__toolbar .menu-filters__cart {
    padding-inline: v.$spacing-sm;
  }
}
</style>
