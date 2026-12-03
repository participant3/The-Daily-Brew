<script setup lang="ts">
import { store } from "../../../stores/auth-store";
import ModalDialog from "../molecules/modal-dialog.vue";
import SignInSection from "./sign-in-section.vue";
import SignUpSection from "./sign-up-section.vue";

function close() {
  store.commit("setAuthMode", null);
}
</script>

<template>
  <div class="auth-dialog">
    <ModalDialog
      :is-open="store.state.authMode !== null"
      :title="store.state.authMode === 'sign-up' ? 'Sign-up' : 'Sign-in'"
      close-label="Close account dialog"
      @closed="close"
    >
      <SignInSection
        v-if="store.state.authMode === 'sign-in'"
        @signed-in="close"
      />

      <SignUpSection
        v-else-if="store.state.authMode === 'sign-up'"
        @sign-in="store.commit('setAuthMode', 'sign-in')"
      />
    </ModalDialog>
  </div>
</template>

<style scoped lang="scss">
@use "../../styles/variables" as v;

.auth-dialog {
  :deep(.side-drawer) {
    gap: v.$spacing-lg;
    overflow-y: auto;
    border-inline-start: 1px solid v.$color-secondary;
    box-shadow: -8px 0 28px rgba(v.$color-primary, 0.22),
      inset 1px 0 rgba(v.$color-white, 0.55);
  }

  :deep(.side-drawer__header) {
    gap: v.$spacing-md;
  }

  :deep(form) {
    display: grid;
    gap: v.$spacing-md;
  }

  :deep(.auth-dialog__field) {
    display: grid;
    gap: v.$spacing-xs;
  }

  :deep(input) {
    width: 100%;
    min-width: 0;
    min-height: 44px;
    padding: v.$spacing-sm v.$spacing-md;
    border: 1px solid v.$color-secondary;
    border-radius: v.$radius-md;
    font: inherit;
    box-shadow: inset 0 1px 3px rgba(v.$color-primary, 0.12);
  }
}
</style>
