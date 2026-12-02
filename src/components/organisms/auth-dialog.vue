<script setup lang="ts">
import { useTemplateRef, watch } from "vue";
import { authMode, startDemoSession } from "../../../stores/auth-store";
import type { DemoSession } from "../../services/auth-service";
import ModalDialog from "../molecules/modal-dialog.vue";
import SignInSection from "./sign-in-section.vue";
import SignUpSection from "./sign-up-section.vue";

const authDialog = useTemplateRef<InstanceType<typeof ModalDialog>>("authDialog");

watch(
  authMode,
  (mode) => {
    if (mode) authDialog.value?.open();
  },
  { flush: "post" },
);

function onSignedIn(session: DemoSession) {
  if (authDialog.value?.close()) startDemoSession(session);
}
</script>

<template>
  <ModalDialog
    ref="authDialog"
    class="auth-dialog"
    heading-id="demo-auth-title"
    close-label="Close account dialog"
    @closed="authMode = null"
  >
    <template #heading>
      <h2 id="demo-auth-title">{{ authMode === "sign-up" ? "Demo sign-up" : "Demo sign-in" }}</h2>
    </template>
    <SignInSection v-if="authMode === 'sign-in'" @signed-in="onSignedIn" />
    <SignUpSection v-else-if="authMode === 'sign-up'" @signed-in="onSignedIn" />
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
