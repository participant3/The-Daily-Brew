<script setup lang="ts">
import { useTemplateRef } from "vue";
import FeedbackDialog from "../components/organisms/feedback-dialog.vue";
import IntroSection from "../components/organisms/intro-section.vue";

const feedbackDialog =
  useTemplateRef<InstanceType<typeof FeedbackDialog>>("feedbackDialog");
</script>

<template>
  <IntroSection />
  <RouterView @open-feedback="feedbackDialog?.open()" />
  <FeedbackDialog ref="feedbackDialog" />
</template>
