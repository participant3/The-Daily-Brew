<script setup lang="ts">
import ExploreButton from "../atoms/explore-button.vue";
import SectionDivider from "../atoms/section-divider.vue";
import CoffeeImage from "../../assets/coffee/coffee.png";
import { useRouter } from "vue-router";
import { translate } from "../../../utils/i18n.ts";

const router = useRouter();
function openMenu() {
  router.push("/menu");
}
</script>

<template>
  <section class="intro-section">
    <div class="intro-section-content">
      <p class="intro-section-subtitle">
        {{ translate("intro_section.hook") }}
      </p>

      <h1 class="intro-section-title">
        {{ translate("intro_section.title_msg") }}
      </h1>

      <ExploreButton
        class = "open-menu-button"
        :text="translate('explore_our_menu_button.explore_our_menu_button')"
        @click="openMenu"
      />

      <SectionDivider class="intro-section__divider" />
    </div>

    <img
      class="intro-section-image"
      :src="CoffeeImage"
      alt="A freshly brewed cup of coffee"
    />
  </section>
</template>

<style scoped lang="scss">
@use "../../styles/variables" as v;
@use "../../styles/mixins" as m;

.intro-section {
  @include m.flex-between;
  padding: 64px;
  gap: v.$spacing-xl;
  min-height: 600px;
}


.intro-section-content {
  flex: 1;
  min-width: 0;
}

.intro-section-subtitle {
  color: v.$color-secondary;
  font-family: v.$font-body;
  font-size: 20px;
  line-height: 1.6;
  margin-bottom: v.$spacing-md;
}

.intro-section-title {
  font-size: 56px;
  margin-bottom: v.$spacing-lg;
}

.intro-section__divider {
  margin: v.$spacing-xl v.$spacing-sm;
  width: 80%;
}

.intro-section__auth {
  color: v.$color-primary;
  line-height: 1.5;
}

.intro-section__auth-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: v.$spacing-sm;
  margin-top: v.$spacing-sm;
}

.open-menu-button {
  font-family: v.$font-heading;
}

.intro-section-image {
  width: 45%;
  max-width: 500px;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: v.$radius-lg;
  box-shadow:
    0 18px 36px -12px rgba(v.$color-primary, 0.38),
    0 4px 10px rgba(v.$color-primary, 0.12);
}

@media (max-width: 1024px) {
  .intro-section {
    padding: v.$spacing-xl;
    min-height: 0;
  }

  .intro-section-title {
    font-size: 44px;
  }
}

@media (max-width: 760px) {
  .intro-section {
    flex-direction: column;
    padding: v.$spacing-xl v.$spacing-md;
    gap: v.$spacing-lg;
    text-align: center;
  }

  .intro-section-content {
    max-width: 520px;
  }

  .intro-section__auth-buttons {
    justify-content: center;
  }

  .intro-section-image {
    width: 100%;
  }
}

@media (max-width: 480px) {
  .intro-section-title {
    font-size: 34px;
    margin-bottom: v.$spacing-md;
  }

  .intro-section-subtitle {
    font-size: 18px;
  }
}
</style>
