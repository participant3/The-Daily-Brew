<script setup lang="ts">
import { translate } from "../../../utils/i18n";
import type { Review } from "../../types/review";
import StarRating from "../atoms/star-rating.vue";

defineProps<{
  review: Review;
}>();
</script>

<template>
  <article class="review-card">
    <StarRating :rating="review.rating" class="review-card__rating" />

    <p class="review-card__description">"{{ translate(review.description) }}"</p>

    <h4>{{ review.name }}</h4>
  </article>
</template>

<style scoped lang="scss">
.review-card {
  padding: 32px;
  background-color: #fffaf4;
  border-radius: 12px;
  text-align: center;

  &__rating {
    color: #b68b42;
    font-size: 24px;
  }

  &__description {
    margin: 20px 0;
    font-style: italic;
  }
}
</style>
