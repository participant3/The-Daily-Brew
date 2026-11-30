<script setup lang="ts">
import type { Feedback } from "../../types/feedback";

defineProps<{
  feedback: Feedback;
}>();
</script>

<template>
  <div class="feedback-card">
    <div class="feedback-card__stars">
      <span v-for="star in feedback.starCount" :key="star"> ★ </span>
    </div>

    <div class="feedback-card__ratings">
      <p>Ambience: {{ feedback.rateAmbience }}/5</p>
      <p>Quality: {{ feedback.rateQuality }}/5</p>
      <p>Service: {{ feedback.rateService }}/5</p>
    </div>

    <p>{{ feedback.feedback }}</p>
  </div>
</template>

<style scoped lang="scss">
@use "../../styles/variables" as v;

.feedback-card {
  padding: v.$spacing-lg;
  border: 1px solid #e7dbce;
  border-radius: v.$radius-lg;
  background: v.$color-white;
  align-items: center;

  &__stars {
    color: goldenrod;
    font-size: 24px;
    margin-bottom: 12px;
  }

  &__ratings {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    margin-bottom: 12px;
  }
}
</style>
