<script setup lang="ts">
import { computed } from "vue";
import { store } from "../../../stores";
import { translate } from "../../../utils/i18n";
import ExploreButton from "../atoms/explore-button.vue";

const user = computed(() => store.state.auth.user);
</script>

<template>
  <main class="profile-page">
    <template v-if="user">
      <h1>Hi {{ user.firstName }}!</h1>
      <RouterView />
    </template>
    <template v-else>
      <h1>{{ translate("navbar.profile") }}</h1>
      <ExploreButton
        :text="translate('navbar.sign_in')"
        @click="store.commit('auth/setAuthMode', 'sign-in')"
      />
    </template>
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
