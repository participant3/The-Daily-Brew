<script setup lang="ts">
import { useRouter } from "vue-router";
import { translate } from "../../../utils/i18n";
import shopBackground from "../../assets/shop/shop-background.jpg";
import shopFront from "../../assets/shop/shop-front.jpg";
import shopInterior from "../../assets/shop/shop-interior.avif";
import shopPastries from "../../assets/shop/shop-pasteries.jpg";
import ExploreButton from "../atoms/explore-button.vue";
import SectionDivider from "../atoms/section-divider.vue";

const router = useRouter();

const photos = [
  { name: "interior", src: shopInterior },
  { name: "front", src: shopFront },
  { name: "pastries", src: shopPastries },
];
</script>

<template>
  <main class="store">
    <section class="store-hero" aria-labelledby="store-title">
      <img class="store-hero__image" :src="shopBackground" alt="" fetchpriority="high" />
      <div class="store-hero__content">
        <h1 id="store-title">{{ translate("our_store.title") }}</h1>
        <p>{{ translate("our_store.welcome") }}</p>
        <ExploreButton
          class="store-hero__menu-button"
          :text="translate('explore_our_menu_button.explore_our_menu_button')"
          @click="router.push({ name: 'menu' })"
        />
      </div>
    </section>

    <section class="store-gallery" aria-labelledby="store-gallery-title">
      <h2 id="store-gallery-title">{{ translate("our_store.gallery_title") }}</h2>
      <SectionDivider class="store-gallery__divider" />

      <div class="store-gallery__grid">
        <figure v-for="photo in photos" :key="photo.name" class="store-photo">
          <img
            :src="photo.src"
            alt=""
            loading="lazy"
            decoding="async"
          />
          <figcaption>{{ translate(`our_store.${photo.name}`) }}</figcaption>
        </figure>
      </div>
    </section>
  </main>
</template>

<style scoped lang="scss">
@use "../../styles/variables" as v;

.store {
  max-width: 1320px;
  margin-inline: auto;
  padding: clamp(16px, 4vw, 48px);
}

.store-hero {
  position: relative;
  isolation: isolate;
  display: grid;
  align-items: center;
  min-height: clamp(380px, 44vw, 530px);
  overflow: hidden;
  border-radius: v.$radius-lg;
  background: v.$color-primary;
  color: v.$color-white;

  &::after {
    position: absolute;
    z-index: -1;
    inset: 0;
    background: linear-gradient(90deg, rgba(33, 22, 15, 0.94), rgba(33, 22, 15, 0.6) 55%, rgba(33, 22, 15, 0.15));
    content: "";
  }
}

.store-hero__image {
  position: absolute;
  z-index: -2;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.store-hero__content {
  max-width: 580px;
  padding: clamp(24px, 6vw, 80px);

  h1 {
    font-size: clamp(40px, 7vw, 78px);
    line-height: 1.1;
  }

  p {
    margin: v.$spacing-md 0 v.$spacing-lg;
    max-width: 34ch;
    font-size: clamp(16px, 2vw, 20px);
    line-height: 1.6;
  }
}

.store-hero__menu-button {
  background-color: #fbf0dd;
  color: v.$color-primary;
  font-family: v.$font-heading;
  padding-inline: min(#{v.$spacing-dxl}, 22vw);

  &:hover {
    background-color: v.$color-white;
  }

  &:focus-visible {
    outline: 2px solid v.$color-white;
    outline-offset: 4px;
  }
}

.store-gallery {
  padding-block: clamp(32px, 5vw, 64px) v.$spacing-lg;

  h2 {
    font-size: clamp(26px, 4vw, 42px);
  }
}

.store-gallery__divider {
  width: 64px;
  margin: v.$spacing-md 0 v.$spacing-lg;
}

.store-gallery__grid {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  grid-template-rows: repeat(2, clamp(175px, 21vw, 250px));
  gap: v.$spacing-md;
}

.store-photo {
  position: relative;
  overflow: hidden;
  border-radius: v.$radius-lg;
  background: v.$color-primary;

  &:first-child {
    grid-row: span 2;
  }

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  figcaption {
    position: absolute;
    inset: auto 0 0;
    padding: 32px v.$spacing-md v.$spacing-md;
    background: linear-gradient(transparent, rgba(33, 22, 15, 0.94));
    color: v.$color-white;
    font-size: 18px;
    font-weight: 700;
  }
}

@media (max-width: 620px) {
  .store-hero::after {
    background: rgba(33, 22, 15, 0.73);
  }

  .store-gallery__grid {
    grid-template-columns: 1fr;
    grid-template-rows: none;
    grid-auto-rows: clamp(210px, 64vw, 330px);
  }

  .store-photo:first-child {
    grid-row: auto;
  }
}
</style>
