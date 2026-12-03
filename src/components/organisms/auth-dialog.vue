<script setup lang="ts">
import { useTemplateRef, watch } from "vue";
import { store } from "../../../stores/auth-store";
import ModalDialog from "../molecules/modal-dialog.vue";
import SignInSection from "./sign-in-section.vue";
import SignUpSection from "./sign-up-section.vue";

const authDialog = useTemplateRef<InstanceType<typeof ModalDialog>>("authDialog");

watch(
  () => store.state.authMode,
  (mode) => {
    if (mode) authDialog.value?.open();
  },
  { flush: "post" },
);
</script>

<template>
  <ModalDialog
    ref="authDialog"
    class="auth-dialog"
    heading-id="demo-auth-title"
    close-label="Close account dialog"
    @closed="store.commit('setAuthMode', null)"
  >
    <template #heading>
      <h2 id="demo-auth-title">{{ store.state.authMode === "sign-up" ? "Demo sign-up" : "Demo sign-in" }}</h2>
    </template>
    <SignInSection v-if="store.state.authMode === 'sign-in'" @signed-in="authDialog?.close()" />
    <SignUpSection v-else-if="store.state.authMode === 'sign-up'" @sign-in="store.commit('setAuthMode', 'sign-in')" />
  </ModalDialog>
</template>

<style scoped lang="scss">
@use "../../styles/variables" as v;

.auth-dialog {
  --modal-padding: #{v.$spacing-lg};
  --modal-header-spacing: #{v.$spacing-md};

  :deep(form) {
    display: grid;
    gap: v.$spacing-sm;
  }

  :deep(input) {
    min-height: 44px;
    padding: v.$spacing-sm v.$spacing-md;
    border: 1px solid v.$color-secondary;
    border-radius: v.$radius-md;
    font: inherit;
  }

  :deep(.auth-dialog__submit) {
    margin-top: v.$spacing-sm;
  }
}
</style>
