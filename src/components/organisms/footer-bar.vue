<script setup lang="ts">
import {
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
} from "lucide-vue-next";
import { translate } from "../../../utils/i18n";

const icons = [Facebook, Twitter, Linkedin, Instagram];

const currentYear = new Date().getFullYear();
</script>


<template>
  <footer class="footer">
    <div class="footer__socials">
      <button
        v-for="(icon, index) in icons"
        :key="index"
        type="button"
        class="footer__icon"
        :aria-label="['Facebook', 'Twitter', 'LinkedIn', 'Instagram'][index]"
      >
        <component :is="icon" :size="22" />
      </button>
    </div>

    <hr class="footer__divider" />

    <h3>The Daily Brew</h3>

    <p class="footer__description">
      {{ translate("footer.footer_description") }}
    </p>

    <hr class="footer__separator" />

    <div>
      &copy; {{ currentYear }} —
      <strong>The Daily Brew</strong>
    </div>
  </footer>
</template>




<style scoped lang="scss">
@use "../../styles/variables" as v;

.footer {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding: 24px;
  text-align: center;
  background: v.$color-primary;
  color: v.$color-white;

  &__socials {
    display: flex;
    gap: 16px;
  }

  &__icon {
    display: flex;
    align-items: center;
    justify-content: center;
    background: transparent;
    border: none;
    color: inherit;
    cursor: pointer;

    &:hover {
      opacity: 0.7;
    }
  }

  &__divider {
    width: 50px;
  }

  &__description {
    max-width: 600px;
    font-size: 14px;
    opacity: 0.8;
  }

  &__separator {
    width: 100%;
    opacity: 0.3;
  }
}
</style>
