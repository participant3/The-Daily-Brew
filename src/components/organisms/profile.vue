<script setup lang="ts">
import { computed } from "vue";
import { store } from "../../../stores/auth-store";

const firstName = computed(() => store.state.user?.firstName);
</script>

<template>
  <main class="profile-page">
    <h1>Hi {{ firstName }}!</h1>
    <RouterView />
  </main>
</template>

<style scoped lang="scss">
@use "../../styles/variables" as v;

.profile-page {
  max-width: 980px;
  margin-inline: auto;
  padding: 48px v.$spacing-lg;

  h1 {
    font-size: 36px;
    color: v.$color-primary;
  }
}
</style>
