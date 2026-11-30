<script setup lang="ts">
import { ref } from "vue";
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
    Categories
  </button>

  <div v-if="isOpen" class="category-panel">
    <div class="category-panel__header">
      <h2>Categories</h2>

      <button
        type="button"
        class="category-panel__close"
        @click="isOpen = false"
      >
        &times;
      </button>
    </div>

    <div class="category-panel__options">
      <button
        v-for="category in categories"
        :key="category.id"
        type="button"
        class="category-panel__option"
        @click="selectCategory(category.id)"
      >
        {{ category.label }}
      </button>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use "../../styles/variables" as v;

.category-panel__trigger,
.category-panel__close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: v.$spacing-sm;
  min-height: 44px;
  padding: v.$spacing-sm v.$spacing-md;
  border: 1px solid v.$color-secondary;
  border-radius: v.$radius-md;
  background: v.$color-background;
  color: v.$color-primary;
}

.category-panel__trigger:hover,
.category-panel__close:hover,
.category-panel__option:hover {
  background: v.$color-cream;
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
  padding: v.$spacing-lg;
  border: 0;
  background: v.$color-background;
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

.category-panel__close {
  min-width: 44px;
  padding: 0;
  font-size: 24px;
}

.category-panel__options {
  display: grid;
  gap: v.$spacing-sm;
  list-style: none;
}

.category-panel__option {
  width: 100%;
  min-height: 44px;
  padding: v.$spacing-sm v.$spacing-md;
  border: 0;
  border-radius: v.$radius-md;
  background: transparent;
  color: inherit;
  text-align: left;
}

.category-panel__option.selected {
  background: v.$color-primary;
  color: v.$color-white;
  font-weight: bold;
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
