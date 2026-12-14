<script setup lang="ts">
import { ArrowBigLeft, ArrowBigRight } from "lucide-vue-next";
import { ref, computed } from "vue";
import ReviewCard from "../molecules/review-card.vue";
import { reviews } from "../../data/reviews";
import ExploreButton from "../atoms/explore-button.vue";
import SectionDivider from "../atoms/section-divider.vue";
import { translate } from "../../../utils/i18n.ts";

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
  <section id="reviews" class="review-carousel">
    <h2 id="reviews-heading" class="review-carousel__heading">
      {{ translate("review_section.title") }}
    </h2>

    <div class="review-carousel__content">
      <button class="review-carousel__arrow" @click="previousReview">
        <ArrowBigLeft color ="white" :size="30" aria-hidden="true" />
      </button>

      <div class="review-carousel__slide" aria-live="polite">
        <Transition name="slide" mode="out-in">
          <ReviewCard
            :key="currentReview.id"
            :review="currentReview"
            class="review-carousel__card"
          />
        </Transition>
      </div>

      <button
        class="review-carousel__arrow"
        @click="nextReview"
        aria-label="Next review"
      >
        <ArrowBigRight color ="white" :size="30" aria-hidden="true" />
      </button>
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

    <SectionDivider class="review-carousel__line" />

    <ExploreButton
      class="review-carousel__feedback-button"
      :text="translate('rate_experience_button.rate_experience')"
      variant="light"
      type="button"
      aria-haspopup="dialog"
      @click="emit('open-feedback')"
    />
  </section>
</template>

<style scoped lang="scss">
@use "../../styles/variables" as v;

.review-carousel {
  padding: 64px 24px;
  text-align: center;
  color: v.$color-primary;
  background:
    linear-gradient(
      rgba(v.$color-dark-background, 0.73),
      rgba(v.$color-dark-background, 0.73)
    ),
    url("../../assets/shop/shop-background.jpg") center / cover no-repeat,
    v.$color-background;

  &__heading {
    color: v.$color-white;
  }

  &__content {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: clamp(8px, 2vw, 20px);
    max-width: 800px;
    margin: 32px auto;
  }

  &__slide {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    padding: 6px clamp(8px, 2vw, 16px) 20px;
  }

  &__card {
    box-shadow:
      0 12px 24px -8px rgba(v.$color-primary, 0.48),
      0 3px 8px rgba(v.$color-primary, 0.2);
  }

  &__arrow {
    display: grid;
    place-items: center;
    flex: 0 0 44px;
    height: 44px;
    border: 0;
    border-radius: 50%;
    background: v.$color-background;
    color: v.$color-primary;
    box-shadow: 0 3px 8px rgba(v.$color-primary, 0.26);

    &:hover {
      background: v.$color-cream;
      box-shadow: 0 5px 12px rgba(v.$color-primary, 0.34);
    }
  }

  &__dots {
    display: flex;
    justify-content: center;
    gap: 10px;

    button {
      width: 10px;
      height: 10px;
      border: 1px solid v.$color-secondary;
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
  width: min(100%, 800px);
  margin: 24px auto 32px;
}

.review-carousel__feedback-button {
  font-family: v.$font-heading;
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
