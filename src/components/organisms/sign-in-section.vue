<script setup lang="ts">
import { ref } from "vue";
import { login } from "../../services/auth-service";

const username = ref("");
const password = ref("");
const errorMessage = ref("");
const submitting = ref(false);
const emit = defineEmits<{ signedIn: [name: string] }>();

async function handleLogin() {
  if (submitting.value) return;
  submitting.value = true;
  errorMessage.value = "";

  try {
    const user = await login(username.value, password.value);
    emit("signedIn", user.firstName || user.username);
  } catch {
    errorMessage.value = "Invalid username or password, or login unavailable.";
  } finally {
    submitting.value = false;
  }
}
</script>

<template>
  <form @submit.prevent="handleLogin">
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

    <button type="submit" :disabled="submitting">
      {{ submitting ? "Signing in…" : "Sign in" }}
    </button>

    <p v-if="errorMessage" role="alert">
      {{ errorMessage }}
    </p>
  </form>
</template>
