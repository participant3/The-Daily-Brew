<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, useTemplateRef } from "vue";
import { changeLanguage, language, translate } from "../../../utils/i18n";
import spanishFlag from "../../assets/flag/spain-flag.jpg";
import englishFlag from "../../assets/flag/us-flag.webp";
import MenuTriggerButton from "../atoms/menu-trigger-button.vue";
import SelectableRowButton from "../atoms/selectable-row-button.vue";

const languages = [
  { code: "en", label: "English", flag: englishFlag },
  { code: "es", label: "Español", flag: spanishFlag },
] as const;

const activeLanguage = computed(() =>
  language.value === "es" ? languages[1] : languages[0],
);
const isOpen = ref(false);
const picker = useTemplateRef<HTMLDivElement>("picker");

function closeAndFocusTrigger() {
  isOpen.value = false;
  picker.value?.querySelector("button")?.focus();
}

function toggle() {
  isOpen.value = !isOpen.value;
  if (isOpen.value) picker.value?.querySelector("button")?.focus();
}

function closeOnEscape(event: KeyboardEvent) {
  if (!isOpen.value) return;
  event.preventDefault();
  event.stopPropagation();
  closeAndFocusTrigger();
}

function selectLanguage(code: "en" | "es") {
  void changeLanguage(code);
  closeAndFocusTrigger();
}

function closeOnFocusOut(event: FocusEvent) {
  if (!picker.value?.contains(event.relatedTarget as Node | null)) {
    isOpen.value = false;
  }
}

function closeOnOutsidePress(event: PointerEvent) {
  if (isOpen.value && picker.value && !event.composedPath().includes(picker.value)) {
    isOpen.value = false;
  }
}

onMounted(() => document.addEventListener("pointerdown", closeOnOutsidePress));
onUnmounted(() => document.removeEventListener("pointerdown", closeOnOutsidePress));
</script>

<template>
  <div ref="picker" class="language-picker" @focusout="closeOnFocusOut" @keydown.esc="closeOnEscape">
    <MenuTriggerButton
      :label="activeLanguage.label"
      :aria-label="`${translate('navbar.language')}: ${activeLanguage.label}`"
      :aria-expanded="isOpen"
      @click="toggle"
    >
      <template #icon>
        <img class="language-picker__flag" :src="activeLanguage.flag" alt="" />
      </template>
      <template #indicator>
        <span class="language-picker__chevron" aria-hidden="true"></span>
      </template>
    </MenuTriggerButton>

    <div
      v-if="isOpen"
      class="language-picker__options"
      role="group"
      :aria-label="translate('navbar.language')"
    >
      <SelectableRowButton
        v-for="option in languages"
        :key="option.code"
        :label="option.label"
        :lang="option.code"
        :selected="option.code === language"
        @click="selectLanguage(option.code)"
      >
        <template #icon>
          <img class="language-picker__flag" :src="option.flag" alt="" />
        </template>
      </SelectableRowButton>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use "../../styles/variables" as v;

.language-picker {
  position: relative;

  &__flag {
    width: 22px;
    height: 15px;
    object-fit: cover;
    border-radius: v.$radius-sm;
  }

  &__chevron {
    width: 6px;
    height: 6px;
    border-right: 1px solid currentColor;
    border-bottom: 1px solid currentColor;
    transform: rotate(45deg);
  }

  &__options {
    position: absolute;
    inset-block-start: calc(100% + #{v.$spacing-sm});
    inset-inline-end: 0;
    display: grid;
    gap: v.$spacing-xs;
    min-width: 176px;
    padding: v.$spacing-sm;
    border: 1px solid v.$color-secondary;
    border-radius: v.$radius-lg;
    background: v.$color-white;
    color: v.$color-primary;
    box-shadow: 0 8px 20px rgba(v.$color-primary, 0.18);
  }
}
</style>
