<script setup lang="ts">
import { ref, useTemplateRef } from "vue";
import CloseButton from "../atoms/close-button.vue";
import ExploreButton from "../atoms/explore-button.vue";
import SignInUp from "../atoms/sign-in-up.vue";
import SignInSection from "./sign-in-section.vue";
import SignUpSection from "./sign-up-section.vue";
import CoffeeImage from "../../assets/coffee/coffee.png";
import { useRouter } from "vue-router";
import { translate } from "../../../utils/i18n.ts";

const router = useRouter();
function openMenu() {
  router.push("/menu");
}

const authDialog = useTemplateRef<HTMLDialogElement>("authDialog");
const authMode = ref<"sign-in" | "sign-up" | null>(null);
const demoUser = ref("");

function openAuth(mode: "sign-in" | "sign-up") {
  authMode.value = mode;
  authDialog.value?.showModal();
}

function onSignedIn(name: string) {
  if (!authDialog.value?.open) return;
  demoUser.value = name;
  authDialog.value.close();
}
</script>

<template>
  <section class="intro-section">
    <div class="intro-section-content">
      <p class="intro-section-subtitle">
        {{ translate("intro_section.hook") }}
      </p>

      <h1 class="intro-section-title">
        {{ translate("intro_section.title_msg") }}
      </h1>

      <ExploreButton
        :text="translate('explore_our_menu_button.explore_our_menu_button')"
        @click="openMenu"
      />

      <hr class="intro-section__divider" />

      <div class="intro-section__auth">
        <p v-if="demoUser" role="status">Signed in to the demo as {{ demoUser }}.</p>
        <p v-else>Sign in and get 5% off your order!</p>

        <div class="intro-section__auth-buttons">
          <SignInUp label="Sign in" :active="authMode !== 'sign-up'" @click="openAuth('sign-in')" />
          <SignInUp
            label="Sign up"
            :active="authMode === 'sign-up'"
            @click="openAuth('sign-up')"
          />
        </div>
      </div>
    </div>

    <img
      class="intro-section-image"
      :src="CoffeeImage"
      alt="A freshly brewed cup of coffee"
    />
    <dialog
      ref="authDialog"
      class="intro-section__auth-dialog"
      aria-labelledby="demo-auth-title"
      @close="authMode = null"
    >
      <div class="intro-section__auth-header">
        <h2 id="demo-auth-title">{{ authMode === "sign-up" ? "Demo sign-up" : "Demo sign-in" }}</h2>
        <CloseButton label="Close account dialog" @click="authDialog?.close()" />
      </div>
      <SignInSection v-if="authMode === 'sign-in'" @signed-in="onSignedIn" />
      <SignUpSection v-else-if="authMode === 'sign-up'" @signed-in="onSignedIn" />
    </dialog>
  </section>
</template>

<style scoped lang="scss">
@use "../../styles/variables" as v;
@use "../../styles/mixins" as m;

.intro-section {
  @include m.flex-between;
  padding: 64px;
  gap: v.$spacing-xl;
  min-height: 600px;
}

.intro-section-content {
  flex: 1;
  min-width: 0;
}

.intro-section-subtitle {
  color: v.$color-secondary;
  font-family: v.$font-body;
  font-size: 20px;
  line-height: 1.6;
  margin-bottom: v.$spacing-md;
}

.intro-section-title {
  font-size: 56px;
  margin-bottom: v.$spacing-lg;
}

.intro-section__divider {
  height: 1px;
  margin: v.$spacing-xl v.$spacing-sm;
  border: 0;
  background: v.$color-secondary;
  width: 80%;
}

.intro-section__auth {
  color: v.$color-primary;
  line-height: 1.5;
}

.intro-section__auth-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: v.$spacing-sm;
  margin-top: v.$spacing-sm;
}

.intro-section__auth-dialog {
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

.intro-section__auth-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: v.$spacing-sm;
  margin-bottom: v.$spacing-md;
}

.intro-section-image {
  width: 45%;
  max-width: 500px;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: v.$radius-lg;
}

@media (max-width: 1024px) {
  .intro-section {
    padding: v.$spacing-xl;
    min-height: 0;
  }

  .intro-section-title {
    font-size: 44px;
  }
}

@media (max-width: 760px) {
  .intro-section {
    flex-direction: column;
    padding: v.$spacing-xl v.$spacing-md;
    gap: v.$spacing-lg;
    text-align: center;
  }

  .intro-section-content {
    max-width: 520px;
  }

  .intro-section__auth-buttons {
    justify-content: center;
  }

  .intro-section-image {
    width: 100%;
  }
}

@media (max-width: 480px) {
  .intro-section-title {
    font-size: 34px;
    margin-bottom: v.$spacing-md;
  }

  .intro-section-subtitle {
    font-size: 18px;
  }
}
</style>
