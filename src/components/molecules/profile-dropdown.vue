<script setup lang="ts">
import { UserRound } from "lucide-vue-next";
import { useRouter } from "vue-router";
import { authMode, demoUser, signOut } from "../../../stores/auth-store";
import { translate } from "../../../utils/i18n";
import SelectableRowButton from "../atoms/selectable-row-button.vue";
import DropdownMenu from "./dropdown-menu.vue";

const router = useRouter();
const emit = defineEmits<{ signedOut: [] }>();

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
      <UserRound :size="20" aria-hidden="true" />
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
