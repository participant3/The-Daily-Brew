<script setup lang="ts">
import { useTemplateRef } from "vue";
import FeedbackDialog from "../components/organisms/feedback-dialog.vue";
import IntroSection from "../components/organisms/intro-section.vue";
import ReviewCarousel from "../components/organisms/review-carousel.vue";

const feedbackDialog =
  useTemplateRef<InstanceType<typeof FeedbackDialog>>("feedbackDialog");
</script>

<template>
  <IntroSection />
  <ReviewCarousel @open-feedback="feedbackDialog?.open()" />
  <FeedbackDialog ref="feedbackDialog" />
</template>
