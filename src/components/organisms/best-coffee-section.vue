<script setup lang="ts">
import { translate } from "../../../utils/i18n";
import icedCoffee from "../../assets/coffee/best_coffee_1.png";
import cappuccino from "../../assets/coffee/best_coffee_2.png";
import whippedCoffee from "../../assets/coffee/best_coffee_3.png";
import espresso from "../../assets/coffee/best_coffee_4.png";
import SectionDivider from "../atoms/section-divider.vue";
import CoffeeCard from "../molecules/coffee-card.vue";

const coffees = [
  { key: "iced_coffee", image: icedCoffee },
  { key: "cappuccino", image: cappuccino },
  { key: "whipped_coffee", image: whippedCoffee },
  { key: "espresso", image: espresso },
];
</script>

<template>
  <section class="best-coffee" aria-labelledby="best-coffee-title">
    <h2 id="best-coffee-title">{{ translate("best_coffee.title") }}</h2>
    <SectionDivider class="best-coffee__divider" />

    <div class="best-coffee__grid">
      <CoffeeCard
        v-for="coffee in coffees"
        :key="coffee.key"
        :image="coffee.image"
        :name="translate(`best_coffee.${coffee.key}.name`)"
        :alt="translate(`best_coffee.${coffee.key}.alt`)"
      />
    </div>
  </section>
</template>

<style scoped lang="scss">
@use "../../styles/variables" as v;

.best-coffee {
  padding: clamp(32px, 5vw, 64px) clamp(16px, 4vw, 64px);
  background: v.$color-cream;
  color: v.$color-primary;
  text-align: center;

  &__divider {
    width: 64px;
    margin: v.$spacing-md auto v.$spacing-xl;
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: v.$spacing-lg;
    max-width: 1200px;
    margin-inline: auto;

    @media (max-width: 760px) {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      column-gap: v.$spacing-md;
    }
  }
}
</style>
