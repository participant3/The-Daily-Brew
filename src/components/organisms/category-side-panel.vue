<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref, useTemplateRef } from "vue";
import { translate } from "../../../utils/i18n";
import CloseButton from "../atoms/close-button.vue";
import MenuTriggerButton from "../atoms/menu-trigger-button.vue";
import SectionDivider from "../atoms/section-divider.vue";
import SelectableRowButton from "../atoms/selectable-row-button.vue";
import type { ProductCategory } from "../../types/product.ts";

defineProps<{
  categories: { id: ProductCategory | "all"; label: string }[];
}>();

const selectedCategory = defineModel<ProductCategory | "all">({
  required: true,
});

const isOpen = ref(false);
const panel = useTemplateRef<HTMLDivElement>("panel");
let returnFocus: EventTarget | null = null;

async function openPanel(event: MouseEvent) {
  returnFocus = event.currentTarget;
  isOpen.value = true;
  await nextTick();
  panel.value?.querySelector("button")?.focus();
}

function closePanel() {
  isOpen.value = false;
  if (returnFocus instanceof HTMLElement) returnFocus.focus();
}

function closeOnEscape(event: KeyboardEvent) {
  if (event.key !== "Escape" || event.defaultPrevented || !isOpen.value) return;
  if (document.querySelector("dialog[open]")) return;
  event.preventDefault();
  closePanel();
}

onMounted(() => document.addEventListener("keydown", closeOnEscape));
onUnmounted(() => document.removeEventListener("keydown", closeOnEscape));

function selectCategory(category: ProductCategory | "all") {
  selectedCategory.value = category;
  closePanel();
}
</script>

<template>
  <MenuTriggerButton
    :label="translate('menu_section.categories')"
    :aria-expanded="isOpen"
    @click="openPanel"
  />

  <div v-if="isOpen" ref="panel" class="category-panel">
    <div class="category-panel__header">
      <h2>{{ translate("menu_section.categories") }}</h2>

      <CloseButton
        :label="translate('menu_section.close_categories')"
        @click="closePanel"
      />
    </div>

    <SectionDivider class="category-panel__line" />

    <div class="category-panel__options">
      <SelectableRowButton
        v-for="category in categories"
        :key="category.id"
        :label="category.label"
        :selected="selectedCategory === category.id"
        @click="selectCategory(category.id)"
      />
    </div>

    <SectionDivider class="category-panel__line" />
  </div>
</template>

<style scoped lang="scss">
@use "../../styles/variables" as v;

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

  background: rgba(v.$color-background-panel, 1);
  color: v.$color-primary;
  text-align: left;
  box-shadow: 8px 0 28px rgba(v.$color-primary, 0.18);

  z-index: 9999;
}

.category-panel__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: v.$spacing-md;
}

.category-panel__options {
  display: grid;
  gap: v.$spacing-sm;
  list-style: none;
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

.category-panel__line {
  margin: v.$spacing-md 0 v.$spacing-lg;
}
</style>
