
<script setup lang="ts">
import { ChevronDown } from "lucide-vue-next";
import { computed, onMounted, ref } from "vue";
import { useDemoLogin } from "../../composables/use-demo-login";
import { getDemoUsers, type DemoSession, type DemoUser } from "../../services/auth-service";
import SelectableRowButton from "../atoms/selectable-row-button.vue";
import SubmitButton from "../atoms/submit-button.vue";
import DropdownMenu from "../molecules/dropdown-menu.vue";

const emit = defineEmits<{ signedIn: [session: DemoSession] }>();
const users = ref<DemoUser[]>([]);
const username = ref("");
const loading = ref(true);
const loadFailed = ref(false);
const { submit, submitting, errorMessage } = useDemoLogin(
  (session) => emit("signedIn", session),
  "Couldn’t sign in as this demo user. Please try again.",
);
const selectedUser = computed(() => users.value.find((user) => user.username === username.value));
const triggerLabel = computed(() =>
  selectedUser.value ? userLabel(selectedUser.value) : "Select a demo user",
);

function userLabel(user: DemoUser) {
  return `${user.firstName} ${user.lastName} (${user.username})`;
}

onMounted(async () => {
  try {
    users.value = await getDemoUsers();
  } catch {
    loadFailed.value = true;
  } finally {
    loading.value = false;
  }
});

function signInAsDemoUser() {
  if (selectedUser.value) {
    const { username, password } = selectedUser.value;
    void submit(username, password);
  }
}
</script>

<template>
  <p v-if="loading" role="status">Loading demo users…</p>
  <p v-else-if="loadFailed" role="alert">Couldn’t load demo users. Reopen the popup to try again.</p>
  <p v-else-if="!users.length" role="status">No demo users are available.</p>
  <form v-else @submit.prevent="signInAsDemoUser">
    <DropdownMenu :label="triggerLabel" :disabled="submitting" full-width>
      <template #trigger>
        <span>{{ triggerLabel }}</span>
        <ChevronDown :size="16" aria-hidden="true" />
      </template>
      <template #default="{ close }">
        <SelectableRowButton
          v-for="user in users"
          :key="user.username"
          :label="userLabel(user)"
          :selected="username === user.username"
          @click="username = user.username; close()"
        />
      </template>
    </DropdownMenu>
    <SubmitButton class="auth-dialog__submit" :disabled="submitting || !username">
      {{ submitting ? "Signing in…" : "Sign in as demo user" }}
    </SubmitButton>
    <p v-if="errorMessage" role="alert">{{ errorMessage }}</p>
  </form>
</template>
