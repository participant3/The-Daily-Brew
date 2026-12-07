<script setup lang="ts">
import { translate } from "../../../utils/i18n";
import { ref } from "vue";
import { store } from "../../../stores/auth-store";
import { useAuthSubmit } from "../../composables/use-auth-submit";
import SubmitButton from "../atoms/submit-button.vue";
import SectionDivider from "../atoms/section-divider.vue";

const emit = defineEmits<{ signedIn: [] }>();
const username = ref("");
const password = ref("");

const { submit, submitting, errorMessage } = useAuthSubmit(async () => {
  await store.dispatch("signIn", {
    username: username.value,
    password: password.value,
  });

  emit("signedIn");
}, "auth.incorrect_details");
</script>

<template>
  <form @submit.prevent="submit">
    <div class="auth-dialog__field">
      <label for="sign-in-username">{{ translate("auth.username") }}</label>
      <input
        id="sign-in-username"
        v-model.trim="username"
        autocomplete="username"
        required
      />
    </div>

    <div class="auth-dialog__field">
      <label for="sign-in-password">{{ translate("auth.password") }}</label>
      <input
        id="sign-in-password"
        v-model="password"
        type="password"
        autocomplete="current-password"
        required
      />
    </div>

    <SubmitButton class="auth-dialog__submit" :disabled="submitting">
      {{ translate(submitting ? "auth.signing_in" : "navbar.sign_in") }}
    </SubmitButton>

    <SectionDivider class="order-cart__divider" />

    <div class="auth-dialog__switch">
      <span>{{ translate("auth.no_account") }}</span>
      <a
        href="#"
        class="auth-dialog__switch-link"
        @click.prevent="store.commit('setAuthMode', 'sign-up')"
      >
        {{ translate("auth.sign_up") }}
      </a>
    </div>

    <p v-if="errorMessage" role="alert">{{ translate(errorMessage) }}</p>
  </form>
</template>

<style scoped lang="scss">
@use "../../styles/variables" as v;

.auth-dialog__switch-link {
  font-weight: bold;
  margin-left: 1.5%;
  color: v.$color-primary;
  text-decoration: underline;
  &:hover {
    color: #1a5fb3;
  }
  cursor: pointer;
}
</style>
