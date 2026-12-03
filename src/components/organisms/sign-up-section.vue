<script setup lang="ts">
import { ref } from "vue";
import { useAuthSubmit } from "../../composables/use-auth-submit";
import { signUp } from "../../services/auth-service";
import SignInUp from "../atoms/sign-in-up.vue";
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
    <input
      v-model.trim="firstName"
      aria-label="First name"
      placeholder="First name"
      required
    />

    <input
      v-model.trim="username"
      aria-label="Username"
      placeholder="Username"
      required
    />

    <input
      v-model="password"
      type="password"
      aria-label="Demo password"
      placeholder="Demo password"
      required
    />

    <SubmitButton
      class="auth-dialog__submit"
      :disabled="submitting || !firstName || !username || !password"
    >
      {{ submitting ? "Submitting…" : "Sign up" }}
    </SubmitButton>
    <p v-if="errorMessage" role="alert">{{ errorMessage }}</p>
  </form>
  <div v-else>
    <SignInUp label="Go to Sign In" active @click="emit('signIn')" />
  </div>
</template>
