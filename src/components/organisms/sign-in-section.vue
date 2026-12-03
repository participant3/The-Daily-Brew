<script setup lang="ts">
import { ref } from "vue";
import { store } from "../../../stores/auth-store";
import { useAuthSubmit } from "../../composables/use-auth-submit";
import SubmitButton from "../atoms/submit-button.vue";

const emit = defineEmits<{ signedIn: [] }>();
const username = ref("");
const password = ref("");

const { submit, submitting, errorMessage } = useAuthSubmit(async () => {
  await store.dispatch("signIn", {
    username: username.value,
    password: password.value,
  });

  emit("signedIn");
}, "Invalid username or password, or login unavailable.");
</script>

<template>
  <form @submit.prevent="submit">
    <div class="auth-dialog__field">
      <label for="sign-in-username">Username</label>
      <input
        id="sign-in-username"
        v-model.trim="username"
        autocomplete="username"
        required
      />
    </div>

    <div class="auth-dialog__field">
      <label for="sign-in-password">Password</label>
      <input
        id="sign-in-password"
        v-model="password"
        type="password"
        autocomplete="current-password"
        required
      />
    </div>

    <SubmitButton class="auth-dialog__submit" :disabled="submitting">
      {{ submitting ? "Signing in…" : "Sign in" }}
    </SubmitButton>

    <p v-if="errorMessage" role="alert">{{ errorMessage }}</p>
  </form>
</template>
