<script setup lang="ts">
import { ref } from "vue";
import { translate } from "../../../utils/i18n";
import { useAuthSubmit } from "../../composables/use-auth-submit";
import { signUp } from "../../services/auth-service";
import SubmitButton from "../atoms/submit-button.vue";
import SectionDivider from "../atoms/section-divider.vue";

const emit = defineEmits<{ signIn: [] }>();
const firstName = ref("");
const username = ref("");
const password = ref("");
const registered = ref(false);

const { submit, submitting, errorMessage } = useAuthSubmit(async () => {
  await signUp(firstName.value, username.value, password.value);
  password.value = "";
  registered.value = true;
}, "auth.sign_up_failed");
</script>

<template>
  <form v-if="!registered" @submit.prevent="submit">
    <div class="auth-dialog__field">
      <label for="sign-up-first-name">{{ translate("auth.first_name") }}</label>
      <input
        id="sign-up-first-name"
        v-model.trim="firstName"
        autocomplete="given-name"
        required
      />
    </div>

    <div class="auth-dialog__field">
      <label for="sign-up-username">{{ translate("auth.username") }}</label>
      <input
        id="sign-up-username"
        v-model.trim="username"
        autocomplete="username"
        required
      />
    </div>

    <div class="auth-dialog__field">
      <label for="sign-up-password">{{ translate("auth.password") }}</label>
      <input
        id="sign-up-password"
        v-model="password"
        type="password"
        autocomplete="new-password"
        required
      />
    </div>

    <SubmitButton
      class="auth-dialog__submit"
      :disabled="submitting || !firstName || !username || !password"
    >
      {{ translate(submitting ? "auth.signing_up" : "navbar.sign_up") }}
    </SubmitButton>

    <SectionDivider class="order-cart__divider" />

    <div class="auth-dialog__switch">
      <span>{{ translate("auth.already_have_account") }}</span>
      <a
        href="#"
        class="auth-dialog__switch-link"
        @click.prevent="emit('signIn')"
      >
        {{ translate("auth.sign_in") }}
      </a>
    </div>

    <p v-if="errorMessage" role="alert">{{ translate(errorMessage) }}</p>
  </form>
  <div v-else>
    <button type="button" class="go-to-sign-in" @click="emit('signIn')">
      {{ translate("auth.go_to_sign_in") }}
    </button>
  </div>
</template>

<style scoped lang="scss">
@use "../../styles/variables" as v;

.go-to-sign-in {
  padding: 12px 24px;
  border: none;
  border-radius: v.$radius-md;
  background-color: v.$color-primary;
  color: v.$color-white;
}

.auth-dialog__switch-link {
  font-weight: bold;
  margin-left: 1.5%;
  color: v.$color-primary;
  text-decoration: underline;
  cursor: pointer;

  &:hover {
    color: #2563eb;
  }
}
</style>
