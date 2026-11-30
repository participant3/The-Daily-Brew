<script setup lang="ts">
import { ref, computed } from "vue";
import ReviewCard from "../molecules/review-card.vue";
import { reviews } from "../../data/reviews";
import ExploreButton from "../atoms/explore-button.vue";

const emit = defineEmits<{
  "open-feedback": [];
}>();

const currentIndex = ref(0);

const currentReview = computed(() => {
  return reviews[currentIndex.value];
});

function nextReview() {
  if (currentIndex.value === reviews.length - 1) {
    // are we displaying the last review
    currentIndex.value = 0;
  } else {
    currentIndex.value = currentIndex.value + 1;
  }
}

function previousReview() {
  if (currentIndex.value === 0) {
    currentIndex.value = reviews.length - 1;
  } else {
    currentIndex.value = currentIndex.value - 1;
  }
}

// directly go to a review
function selectReview(index: number) {
  currentIndex.value = index;
}
</script>

<template>
  <section
    id="reviews"
    class="review-carousel"
    aria-labelledby="reviews-heading"
  >
    <h2 id="reviews-heading">What our customers say</h2>

    <div class="review-carousel__content">
      <button @click="previousReview" aria-label="Previous review">❮</button>

      <div class="review-carousel__slide" aria-live="polite">
        <Transition name="slide" mode="out-in">
          <ReviewCard :key="currentReview.id" :review="currentReview" />
        </Transition>
      </div>

      <button @click="nextReview" aria-label="Next review">❯</button>
    </div>

    <div class="review-carousel__dots">
      <button
        v-for="(review, index) in reviews"
        :key="review.id"
        :class="{ active: currentIndex === index }"
        :aria-label="`Go to review ${index + 1}`"
        :aria-current="currentIndex === index"
        @click="selectReview(index)"
      />
    </div>

    <hr class="review-carousel__line" />

    <ExploreButton
      text="Rate your experience!"
      type="button"
      aria-haspopup="dialog"
      @click="emit('open-feedback')"
    />
  </section>
</template>

<style scoped lang="scss">
.review-carousel {
  padding: 64px 24px;
  text-align: center;
  background-color: #f5eee4;

  &__content {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 20px;
    max-width: 800px;
    margin: 32px auto;
  }

  &__slide {
    flex: 1;
    min-width: 0;
    overflow: hidden;
  }

  &__dots {
    display: flex;
    justify-content: center;
    gap: 10px;

    button {
      width: 10px;
      height: 10px;
      border: none;
      border-radius: 50%;
      background-color: #d6c6b6;
    }

    .active {
      background-color: #79563d;
    }
  }

  button {
    cursor: pointer;
  }
}

.review-carousel__line {
  width: 100%;
  border: none;
  height: 2px;
  background-color: #ddd;
  margin-top: 20px;
  margin-bottom: 40px;
}

.slide-enter-active,
.slide-leave-active {
  transition:
    transform 0.3s ease,
    opacity 0.3s ease;
}

.slide-enter-from {
  transform: translateX(30px);
  opacity: 0;
}

.slide-leave-to {
  transform: translateX(-30px);
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .slide-enter-active,
  .slide-leave-active {
    transition: none;
  }
}
</style>
