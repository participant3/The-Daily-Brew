<script setup lang="ts">
import type { Review } from '../../types/review'

defineProps<{
    review: Review
}>()




</script>

<template>
    <article class="review-card">
        <div
            class="review-card__rating"
            :aria-label="`${review.rating} out of 5 stars`"
        >
            <span aria-hidden="true">
                {{ '★'.repeat(review.rating) }}
            </span>
        </div>

        <p class="review-card__description">
            "{{ review.description }}"
        </p>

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