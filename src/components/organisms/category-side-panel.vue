<script setup lang="ts">
import { ref } from "vue";
import { translate } from "../../../utils/i18n";
import CloseButton from "../atoms/close-button.vue";
import type { ProductCategory } from "../../types/product.ts";

defineProps<{
  categories: { id: ProductCategory | "all"; label: string }[];
}>();

const selectedCategory = defineModel<ProductCategory | "all">({
  required: true,
});

const isOpen = ref(false);

function selectCategory(category: ProductCategory | "all") {
  selectedCategory.value = category;
  isOpen.value = false;
}
</script>

<template>
  <button type="button" class="category-panel__trigger" @click="isOpen = true">
    <span class="category-panel__icon" aria-hidden="true">
      <span></span>
      <span></span>
      <span></span>
    </span>
    {{ translate("menu_section.categories") }}
  </button>

  <div v-if="isOpen" class="category-panel">
    <div class="category-panel__header">
      <h2>{{ translate("menu_section.categories") }}</h2>

      <CloseButton :label="translate('menu_section.close_categories')" @click="isOpen = false" />
    </div>

    <div class="category-panel__options">
      <button
        v-for="category in categories"
        :key="category.id"
        type="button"
        class="category-panel__option"
        :class="{ selected: selectedCategory === category.id }"
        :aria-pressed="selectedCategory === category.id"
        @click="selectCategory(category.id)"
      >
        <span>{{ category.label }}</span>
        <span v-if="selectedCategory === category.id" aria-hidden="true">✓</span>
      </button>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use "../../styles/variables" as v;

.category-panel__trigger {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: v.$spacing-sm;
  min-height: 44px;
  padding: v.$spacing-sm v.$spacing-lg;
  border: 1px solid v.$color-secondary;
  border-radius: 999px;
  background: v.$color-white;
  color: v.$color-primary;
  font-weight: 600;
  box-shadow: 0 2px 6px rgba(v.$color-primary, 0.1);
}

.category-panel__trigger:hover {
  background: v.$color-cream;
}

.category-panel__trigger:focus-visible,
.category-panel__option:focus-visible {
  outline: 2px solid v.$color-primary;
  outline-offset: 2px;
}

.category-panel__icon {
  display: grid;
  gap: v.$spacing-xs;
}

.category-panel__icon span {
  width: 18px;
  height: 2px;
  border-radius: v.$radius-sm;
  background: currentColor;
}

.category-panel {
  position: fixed;
  inset: 0 auto 0 0;
  width: 320px;
  max-width: calc(100% - 24px);
  max-height: none;
  height: 100%;
  overflow-y: auto;
  padding: v.$spacing-lg;
  border: 0;
  background: rgba(v.$color-background, 1);
  color: v.$color-primary;
  text-align: left;
  box-shadow: 8px 0 28px rgba(v.$color-primary, 0.18);

  z-index: 9999; // Add this
}

.category-panel__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: v.$spacing-md;
  margin-bottom: v.$spacing-lg;
}

.category-panel__options {
  display: grid;
  gap: v.$spacing-sm;
  list-style: none;
}

.category-panel__option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: v.$spacing-sm;
  width: 100%;
  min-height: 48px;
  padding: v.$spacing-sm v.$spacing-md;
  border: 1px solid rgba(v.$color-secondary, 0.5);
  border-radius: v.$radius-lg;
  background: v.$color-white;
  color: inherit;
  font-weight: 600;
  text-align: left;
  box-shadow: 0 2px 4px rgba(v.$color-primary, 0.08);

  &:hover {
    border-color: v.$color-secondary;
    background: #fff8ee;
  }
}

.category-panel__option.selected {
  border-color: v.$color-primary;
  background: v.$color-primary;
  color: v.$color-white;
}

@keyframes slide-in {
  from {
    transform: translateX(-100%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .category-panel {
    animation: none;
  }
}
</style>
