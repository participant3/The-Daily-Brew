<script setup lang="ts">
import { UserRound } from "lucide-vue-next";
import { computed, ref, watch } from "vue";
import { useRouter } from "vue-router";
import { store } from "../../../stores";
import { translate } from "../../../utils/i18n";
import SelectableRowButton from "../atoms/selectable-row-button.vue";
import DropdownMenu from "./dropdown-menu.vue";

const router = useRouter();
const emit = defineEmits<{ signedOut: [] }>();

const imageFailed = ref(false);

const demoUser = computed(() => store.state.auth.user?.firstName || "");
const demoUserImage = computed(() => store.state.auth.user?.image || "");

watch(demoUserImage, () => {
  imageFailed.value = false;
});

function goToProfile(close: () => void) {
  close();
  void router.push({ name: "order-history" });
}

function signOutAndGoHome(close: () => void) {
  close();
  void store.dispatch("auth/signOut");
  emit("signedOut");
  void router.replace({ name: "home" });
}
</script>

<template>
  <DropdownMenu
    :label="demoUser || translate('navbar.profile')"
    :tooltip="translate('navbar.user_profile')"
  >
    <template #trigger>
      <img
        v-if="demoUserImage && !imageFailed"
        class="profile-dropdown__avatar"
        :src="demoUserImage"
        alt=""
        width="26"
        height="26"
        @error="imageFailed = true"
      />

      <UserRound v-else :size="20" aria-hidden="true" />

      <span v-if="demoUser">{{ demoUser }}</span>
    </template>

    <template #default="{ close }">
      <template v-if="store.getters['auth/isAuthenticated']">
        <SelectableRowButton
          :label="translate('navbar.profile')"
          @click="goToProfile(close)"
        />
        <SelectableRowButton
          :label="translate('navbar.sign_out')"
          @click="signOutAndGoHome(close)"
        />
      </template>

      <template v-else>
        <SelectableRowButton
          :label="translate('navbar.sign_in')"
          @click="
            close();
            store.commit('auth/setAuthMode', 'sign-in');
          "
        />

        <SelectableRowButton
          :label="translate('navbar.sign_up')"
          @click="
            close();
            store.commit('auth/setAuthMode', 'sign-up');
          "
        />
      </template>
    </template>
  </DropdownMenu>
</template>

<style scoped lang="scss">
.profile-dropdown__avatar {
  border-radius: 50%;
  object-fit: cover;
}
</style>
