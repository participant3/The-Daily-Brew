<script setup lang="ts">
import { ref } from "vue";
import { useAuthSubmit } from "../../composables/use-auth-submit";
import { signUp } from "../../services/auth-service";
import SubmitButton from "../atoms/submit-button.vue";

const emit = defineEmits<{ signIn: [] }>();
const firstName = ref("");
const username = ref("");
const password = ref("");
const registered = ref(false);

const { submit, submitting, errorMessage } = useAuthSubmit(async () => {
  await signUp(firstName.value, username.value, password.value);
  password.value = "";
  registered.value = true;
}, "Sign Up failed. Please try again.");
</script>

<template>
  <form v-if="!registered" @submit.prevent="submit">
    <div class="auth-dialog__field">
      <label for="sign-up-first-name">First name</label>
      <input
        id="sign-up-first-name"
        v-model.trim="firstName"
        autocomplete="given-name"
        required
      />
    </div>

    <div class="auth-dialog__field">
      <label for="sign-up-username">Username</label>
      <input
        id="sign-up-username"
        v-model.trim="username"
        autocomplete="username"
        required
      />
    </div>

    <div class="auth-dialog__field">
      <label for="sign-up-password">Password</label>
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
      {{ submitting ? "Submitting…" : "Sign up" }}
    </SubmitButton>
    <p v-if="errorMessage" role="alert">{{ errorMessage }}</p>
  </form>
  <div v-else>
    <button type="button" class="go-to-sign-in" @click="emit('signIn')">
      Go to Sign In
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
</style>
