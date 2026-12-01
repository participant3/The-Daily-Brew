<script setup lang="ts">
import { ref } from "vue";
import { changeLanguage, language, translate } from "../../../utils/i18n";

const links = [
  { to: "/", label: "navbar.home" },
  { to: "/menu", label: "navbar.menu" },
  { to: "/#reviews", label: "navbar.reviews" },
];

const isOpen = ref(false);

function selectLanguage(event: Event) {
  const code = (event.target as HTMLSelectElement).value;
  if (code === "en" || code === "es") void changeLanguage(code);
}
</script>

<template>
  <nav class="nav-bar" aria-label="Main navigation">
    <h2 class="nav-bar__logo">The Daily Brew.</h2>

    <button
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
      <select
        :value="language"
        :aria-label="translate('navbar.language')"
        @change="selectLanguage"
      >
        <option value="en" lang="en">English</option>
        <option value="es" lang="es">Español</option>
      </select>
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
  padding: v.$spacing-xl;
  background-color: v.$color-cream;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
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

.nav-bar__links a:hover {
  color: v.$color-secondary;
}

.hamburger {
  display: none;
  font-size: 26px;
  border: none;
  background: transparent;
  cursor: pointer;
}

@media (width < 750px) {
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
    background-color: v.$color-cream;
  }

  .nav-bar__links.is-open {
    display: flex;
  }
}
</style>
