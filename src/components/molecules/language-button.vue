<script setup lang="ts">
import { changeLanguage, language, translate } from "../../../utils/i18n";
import spanishFlag from "../../assets/flag/spain-flag.jpg";
import englishFlag from "../../assets/flag/us-flag.webp";
import SelectableRowButton from "../atoms/selectable-row-button.vue";
import DropdownMenu from "./dropdown-menu.vue";
import { Globe } from "lucide-vue-next";

const languages = [
  { code: "en", label: "English", flag: englishFlag },
  { code: "es", label: "Español", flag: spanishFlag },
] as const;

function selectLanguage(code: "en" | "es", close: () => void) {
  void changeLanguage(code); // immiediateluy closes the menu
  close();
}
</script>

<template>
  <DropdownMenu
    class="language-picker"
    :label="translate('navbar.choose_language')"
    :tooltip="translate('navbar.language')"
  >
    <template #trigger>
      <Globe :size="20" aria-hidden="true" />
    </template>

    <template #default="{ close }">
      <SelectableRowButton
        v-for="option in languages"
        :key="option.code"
        :label="option.label"
        :lang="option.code"
        :selected="option.code === language"
        @click="selectLanguage(option.code, close)"
      >
        <template #icon>
          <img class="language-picker__flag" :src="option.flag" alt="" />
        </template>
      </SelectableRowButton>
    </template>
  </DropdownMenu>
</template>

<style scoped lang="scss">
@use "../../styles/variables" as v;

.language-picker {
  :deep(.dropdown-menu__trigger) {
    border: none;
    background: transparent;
    color: inherit;
  }

  :deep(.dropdown-menu__trigger:enabled:hover) {
    background: transparent;
  }

  :deep(.dropdown-menu__trigger[aria-expanded="false"]:is(:hover, :focus-visible)::after) {
    content: attr(data-tooltip);
    position: absolute;
    top: 100%;
    left: 50%;
    transform: translateX(-50%);
    padding: v.$spacing-xs v.$spacing-sm;
    border-radius: v.$radius-sm;
    background: v.$color-brown;
    color: v.$color-white;
    font-size: 12px;
    white-space: nowrap;
    pointer-events: none;
  }

  &__flag {
    width: 22px;
    height: 15px;
    object-fit: cover;
    border-radius: v.$radius-sm;
  }
}
</style>
