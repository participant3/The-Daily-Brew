<script setup lang="ts">
import { ref } from "vue";
import { useDemoLogin } from "../../composables/use-demo-login";
import type { DemoSession } from "../../services/auth-service";
import SubmitButton from "../atoms/submit-button.vue";

const username = ref("");
const password = ref("");
const emit = defineEmits<{ signedIn: [session: DemoSession] }>();
const { submit, submitting, errorMessage } = useDemoLogin(
  (session) => emit("signedIn", session),
  "Invalid username or password, or login unavailable.",
);
</script>

<template>
  <form @submit.prevent="submit(username, password)">
    <label for="username">Username</label>

    <input
      id="username"
      v-model.trim="username"
      type="text"
      autocomplete="off"
      required
    />

    <label for="password">Password</label>

    <input id="password" v-model="password" type="password" required />

    <SubmitButton class="auth-dialog__submit" :disabled="submitting">
      {{ submitting ? "Signing in…" : "Sign in" }}
    </SubmitButton>

    <p v-if="errorMessage" role="alert">
      {{ errorMessage }}
    </p>
  </form>
</template>
