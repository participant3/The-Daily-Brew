<script setup lang="ts">
import NavBar from "./components/organisms/nav-bar.vue";
import AuthDialog from "./components/organisms/auth-dialog.vue";
</script>

<template>
  <NavBar />
  <RouterView />
  <AuthDialog />
</template>
