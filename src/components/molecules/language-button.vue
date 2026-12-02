<script setup lang="ts">
import { computed } from "vue";
import { changeLanguage, language, translate } from "../../../utils/i18n";
import spanishFlag from "../../assets/flag/spain-flag.jpg";
import englishFlag from "../../assets/flag/us-flag.webp";
import SelectableRowButton from "../atoms/selectable-row-button.vue";
import DropdownMenu from "./dropdown-menu.vue";

const languages = [
  { code: "en", label: "English", flag: englishFlag },
  { code: "es", label: "Español", flag: spanishFlag },
] as const;

const activeLanguage = computed(() =>
  language.value === "es" ? languages[1] : languages[0],
);

function selectLanguage(code: "en" | "es", close: () => void) {
  void changeLanguage(code);
  close();
}
</script>

<template>
  <DropdownMenu
    class="language-picker"
    :label="`${translate('navbar.language')}: ${activeLanguage.label}`"
    :tooltip="translate('navbar.choose_language')"
  >
    <template #trigger>
      <img class="language-picker__flag" :src="activeLanguage.flag" alt="" />
      {{ activeLanguage.label }}
      <span class="language-picker__chevron" aria-hidden="true"></span>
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
  --dropdown-trigger-padding: #{v.$spacing-sm} #{v.$spacing-lg};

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
}
</style>
