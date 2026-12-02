<script setup lang="ts">
import { useTemplateRef, watch } from "vue";
import { authMode, startDemoSession } from "../../../stores/auth-store";
import type { DemoSession } from "../../services/auth-service";
import CloseButton from "../atoms/close-button.vue";
import SignInSection from "./sign-in-section.vue";
import SignUpSection from "./sign-up-section.vue";

const authDialog = useTemplateRef<HTMLDialogElement>("authDialog");

watch(
  authMode,
  (mode) => {
    const dialog = authDialog.value;
    if (mode && dialog && !dialog.open) dialog.showModal();
  },
  { flush: "post" },
);

function onSignedIn(session: DemoSession) {
  if (!authDialog.value?.open) return;
  startDemoSession(session);
  authDialog.value.close();
}
</script>

<template>
  <dialog
    ref="authDialog"
    class="auth-dialog"
    aria-labelledby="demo-auth-title"
    @close="authMode = null"
    @keydown.esc.capture.prevent.stop="authDialog?.close()"
  >
    <div class="auth-dialog__header">
      <h2 id="demo-auth-title">{{ authMode === "sign-up" ? "Demo sign-up" : "Demo sign-in" }}</h2>
      <CloseButton label="Close account dialog" @click="authDialog?.close()" />
    </div>
    <SignInSection v-if="authMode === 'sign-in'" @signed-in="onSignedIn" />
    <SignUpSection v-else-if="authMode === 'sign-up'" @signed-in="onSignedIn" />
  </dialog>
</template>

<style scoped lang="scss">
@use "../../styles/variables" as v;

.auth-dialog {
  margin: auto;
  width: min(420px, calc(100% - 32px));
  max-height: calc(100dvh - 32px);
  padding: v.$spacing-lg;
  border: 1px solid v.$color-secondary;
  border-radius: v.$radius-lg;
  color: v.$color-primary;
  background: v.$color-white;
  text-align: left;

  &::backdrop {
    background: rgba(v.$color-primary, 0.55);
  }

  :deep(form) {
    display: grid;
    gap: v.$spacing-sm;
  }

  :deep(input),
  :deep(select),
  :deep(button[type="submit"]) {
    min-height: 44px;
    padding: v.$spacing-sm v.$spacing-md;
    border: 1px solid v.$color-secondary;
    border-radius: v.$radius-md;
    font: inherit;
  }

  :deep(button[type="submit"]) {
    margin-top: v.$spacing-sm;
    background: v.$color-primary;
    color: v.$color-white;
  }

  :deep(button:disabled) {
    opacity: 0.65;
  }
}

.auth-dialog__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: v.$spacing-sm;
  margin-bottom: v.$spacing-md;
}
</style>
