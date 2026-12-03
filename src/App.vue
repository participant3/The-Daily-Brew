<script setup lang="ts">
import { onMounted } from "vue";
import { useAuthStore } from "../stores/auth-store";
import NavBar from "./components/organisms/nav-bar.vue";
import AuthDialog from "./components/organisms/auth-dialog.vue";

const auth = useAuthStore();
onMounted(auth.restoreSession);
</script>

<template>
  <NavBar />
  <RouterView />
  <AuthDialog />
</template>
