
<script setup lang="ts">
import { onMounted, ref } from "vue";
import { getDemoUsers, login, type DemoUser } from "../../services/auth-service";

const emit = defineEmits<{ signedIn: [name: string] }>();
const users = ref<DemoUser[]>([]);
const username = ref("");
const loading = ref(true);
const loadFailed = ref(false);
const submitting = ref(false);
const errorMessage = ref("");

onMounted(async () => {
  try {
    users.value = await getDemoUsers();
  } catch {
    loadFailed.value = true;
  } finally {
    loading.value = false;
  }
});

async function signInAsDemoUser() {
  if (submitting.value) return;
  const selected = users.value.find((user) => user.username === username.value);
  if (!selected) return;

  submitting.value = true;
  errorMessage.value = "";

  try {
    const user = await login(selected.username, selected.password);
    emit("signedIn", user.firstName || user.username);
  } catch {
    errorMessage.value = "Couldn’t sign in as this demo user. Please try again.";
  } finally {
    submitting.value = false;
  }
}
</script>

<template>
  <p v-if="loading" role="status">Loading demo users…</p>
  <p v-else-if="loadFailed" role="alert">Couldn’t load demo users. Reopen the popup to try again.</p>
  <p v-else-if="!users.length" role="status">No demo users are available.</p>
  <form v-else @submit.prevent="signInAsDemoUser">
    <label for="demo-account">Choose a demo user</label>
    <select id="demo-account" v-model="username" :disabled="submitting" required>
      <option value="" disabled>Select a demo user</option>
      <option v-for="user in users" :key="user.username" :value="user.username">
        {{ user.firstName }} {{ user.lastName }} ({{ user.username }})
      </option>
    </select>
    <button type="submit" :disabled="submitting || !username">
      {{ submitting ? "Signing in…" : "Sign in as demo user" }}
    </button>
    <p v-if="errorMessage" role="alert">{{ errorMessage }}</p>
  </form>
</template>
