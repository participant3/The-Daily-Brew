<script setup lang="ts">
import { translate } from "../../../utils/i18n";
import { Gift } from "lucide-vue-next";
</script>

<template>
  <div class="promotion-banner">
    <Gift :size="18" />

    <RouterLink to="/sign-in">
      {{ translate("promotion_banner.sign_in") }}
    </RouterLink>

    <span>|</span>

    <RouterLink to="/sign-up">
      {{ translate("promotion_banner.sign_up") }}
    </RouterLink>
  </div>
</template>

<style scoped lang="scss">
@use "../../styles/variables" as v;

.promotion-banner {
  margin-top: 1%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 10px;
  background: v.$color-primary;
  color: v.$color-white;
  font-size: 14px;

  a {
    color: v.$color-white;
    text-decoration: underline;

    &:hover {
      color: rgb(224, 224, 146);
    }
  }
}
</style>
