<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue"; // used to manage the reactive state of the hamburger menu
import { translate } from "../../../utils/i18n";
import LanguageButton from "../molecules/language-button.vue";
import ProfileDropdown from "../molecules/profile-dropdown.vue";

// routing with n8n translation
const links = [
  { to: "/", label: "navbar.home" },
  { to: "/menu", label: "navbar.menu" },
  { to: "/store", label: "navbar.our_store" },
];

const isOpen = ref(false);

function closeOnEscape(event: KeyboardEvent) {
  if (event.key === "Escape" && isOpen.value) {
    isOpen.value = false;
  }
}

onMounted(() => {
  window.addEventListener("keydown", closeOnEscape);
});

onUnmounted(() => {
  window.removeEventListener("keydown", closeOnEscape);
});
</script>

<template>
  <nav
    class="nav-bar"
    aria-label="Main navigation"
    @keydown.esc="closeOnEscape"
  >
    <h2 class="nav-bar__logo">The Daily Brew.</h2>

    <button
      ref="menuToggle"
      class="hamburger"
      type="button"
      aria-label="Toggle navigation menu"
      :aria-expanded="isOpen"
      @click="isOpen = !isOpen"
    >
      {{ isOpen ? "✕" : "☰" }}
    </button>

    <div class="nav-bar__links" :class="{ 'is-open': isOpen }">
      <RouterLink
        v-for="link in links"
        :key="link.to"
        :to="link.to"
        @click="isOpen = false"
      >
        {{ translate(link.label) }}
      </RouterLink>
      <div class="nav-bar__pickers">
        <LanguageButton class="nav-bar__language" />
        <ProfileDropdown @signed-out="isOpen = false" />
      </div>
    </div>
  </nav>
</template>

<style scoped lang="scss">
@use "../../styles/variables" as v;
@use "../../styles/mixins" as m;

.nav-bar {
  @include m.flex-between;
  position: sticky;
  top: 0;
  z-index: 10;
  padding: v.$spacing-lg;
  background-color: rgba(v.$color-background-panel, 0.97);
  color: v.$color-brown;
  // color: v.$color-white;
  box-shadow: 11px 16px 17px rgba(0, 0, 0, 0.15);
}

.nav-bar__logo {
  font-size: 40px;
  margin-left: 5%;
}

.nav-bar__links {
  display: flex;
  align-items: center;
  gap: v.$spacing-xl;
  margin-right: 5%;
  font-weight: 900;
}

// controls the layout of your language selector and profile dropdown inside the navigation bar.
.nav-bar__pickers {
  display: flex;
  gap: v.$spacing-xl;
}

@media (width < 900px) {
  .nav-bar__pickers {
    flex-direction: column;
  }
}

.nav-bar__links a:hover,
.nav-bar__links a:focus-visible {
  text-decoration: underline;
  text-underline-offset: 4px;
}

.hamburger {
  display: none;
  font-size: 26px;
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;
}

@media (width < 900px) {
  .nav-bar__logo {
    font-size: 26px;
    margin-left: 0;
  }

  .hamburger {
    display: block;
  }

  .nav-bar__links {
    display: none;
    position: absolute;
    top: 100%;
    right: 0;
    margin-right: 0;
    flex-direction: column;
    align-items: flex-start;
    padding: v.$spacing-lg;
    background-color: v.$color-brown;
  }

  .nav-bar__links.is-open {
    display: flex;
  }

  .nav-bar__pickers {
    grid-template-columns: 1fr;
  }

  // prevent the profile and language dropdown from overlapping
  .nav-bar__language :deep(.dropdown-menu__options) {
    position: static;
    max-height: none;
    margin-top: v.$spacing-sm;
  }
}
</style>
