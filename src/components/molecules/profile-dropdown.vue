<script setup lang="ts">
import { UserRound } from "lucide-vue-next";
import { ref, watch } from "vue";
import { useRouter } from "vue-router";
import { authMode, demoUser, demoUserImage, signOut } from "../../../stores/auth-store";
import { translate } from "../../../utils/i18n";
import SelectableRowButton from "../atoms/selectable-row-button.vue";
import DropdownMenu from "./dropdown-menu.vue";

const router = useRouter();
const emit = defineEmits<{ signedOut: [] }>();
const imageFailed = ref(false);

watch(demoUserImage, () => { imageFailed.value = false; });

function signOutAndGoHome(close: () => void) {
  close();
  signOut();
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
      <SelectableRowButton
        v-if="demoUser"
        :label="translate('navbar.sign_out')"
        @click="signOutAndGoHome(close)"
      />
      <template v-else>
        <SelectableRowButton
          :label="translate('navbar.sign_in')"
          @click="close(); authMode = 'sign-in'"
        />
        <SelectableRowButton
          :label="translate('navbar.sign_up')"
          @click="close(); authMode = 'sign-up'"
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
