<script setup lang="ts">
import { onMounted, onUnmounted, ref, useTemplateRef } from "vue";

defineProps<{
  label: string;
  tooltip?: string;
  fullWidth?: boolean;
  disabled?: boolean;
}>();

const isOpen = ref(false);
const dropdown = useTemplateRef<HTMLDivElement>("dropdown");
const trigger = useTemplateRef<HTMLButtonElement>("trigger");

function toggle() {
  isOpen.value = !isOpen.value;
}

function close() {
  isOpen.value = false;
  trigger.value?.focus();
}

function onEscape(event: KeyboardEvent) {
  if (!isOpen.value) return;
  event.stopPropagation(); // pressing escape will close the hamburger menu and dropdown
  close();
}

// the event that is receiving focus is retrieved
// if that is out of the dropdown, we can close it
function onFocusOut(event: FocusEvent) {
  if (!dropdown.value?.contains(event.relatedTarget as Node | null)) {
    isOpen.value = false;
  }
}

function onOutsidePress(event: PointerEvent) {
  if (dropdown.value && !event.composedPath().includes(dropdown.value)) {
    isOpen.value = false;
  }
}

onMounted(() => {
  console.log("Dropdown component has mounted");

  document.addEventListener("pointerdown", onOutsidePress);

  console.log("Pointerdown event listener has been registered");
});




onUnmounted(() => document.removeEventListener("pointerdown", onOutsidePress));
</script>

<template>
  <div
    ref="dropdown"
    class="dropdown-menu"
    :class="{ 'dropdown-menu--full-width': fullWidth }"
    @focusout="onFocusOut"
    @keydown.esc="onEscape"
  >
    <button
      ref="trigger"
      type="button"
      class="dropdown-menu__trigger"
      :aria-label="label"
      :data-tooltip="tooltip"
      :aria-expanded="isOpen"
      :disabled="disabled"
      @click="toggle"
    >
      <slot name="trigger" />
    </button>

    <div
      v-if="isOpen"
      class="dropdown-menu__options"
      role="group"
      :aria-label="label"
      tabindex="-1"
    >
      <slot :close="close" />
    </div>
  </div>
</template>

<style scoped lang="scss">
@use "../../styles/variables" as v;

.dropdown-menu {
  position: relative;

  &__trigger {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: v.$spacing-sm;
    min-width: 44px;
    min-height: 44px;
    padding: var(--dropdown-trigger-padding, #{v.$spacing-sm});
    border: 1px solid v.$color-secondary;
    border-radius: 999px;
    background: v.$color-white;
    color: v.$color-primary;
    font-weight: 600;

    &:enabled:hover {
      background: v.$color-cream;
    }

    &:focus-visible {
      outline: 2px solid v.$color-white;
      outline-offset: 2px;
      box-shadow: 0 0 0 2px v.$color-primary;
    }
  }

  &__options {
    position: absolute;
    inset-inline-end: 0;
    display: grid;
    gap: v.$spacing-xs;
    min-width: 176px;
    max-height: min(240px, 40vh);
    overflow: auto;
    padding: v.$spacing-sm;
    border: 1px solid v.$color-secondary;
    border-radius: v.$radius-lg;
    background: v.$color-white;
    color: v.$color-primary;
    box-shadow: 0 8px 20px rgba(v.$color-primary, 0.18);
  }

  &--full-width {
    min-width: 0;

    .dropdown-menu__trigger {
      width: 100%;
      justify-content: space-between;
      padding-inline: v.$spacing-md;
      border-radius: v.$radius-md;
      text-align: left;
    }

    .dropdown-menu__options {
      position: static;
      min-width: 0;
      margin-top: v.$spacing-xs;
    }
  }
}
</style>
