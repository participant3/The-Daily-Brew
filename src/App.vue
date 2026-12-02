<script setup lang="ts">
import { onMounted } from "vue";
import { restoreDemoSession } from "../stores/auth-store";
import NavBar from "./components/organisms/nav-bar.vue";
import AuthDialog from "./components/organisms/auth-dialog.vue";

onMounted(restoreDemoSession);
</script>

<template>
  <NavBar />
  <RouterView />
  <AuthDialog />
</template>
