<script setup lang="ts">
import NavBar from "./components/organisms/nav-bar.vue";
import AuthDialog from "./components/organisms/auth-dialog.vue";
import FooterBar from "./components/organisms/footer-bar.vue";
</script>

<template>
  <NavBar />
  <RouterView />
  <AuthDialog />
  <FooterBar/>
</template>
