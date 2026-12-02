<script setup lang="ts">
defineProps<{
  question: string;
}>();

const rating = defineModel<number>({ required: true });
</script>

<template>
  <div class="rating">
    <p>{{ question }}</p>

    <div class="rating__options">
      <button
        v-for="number in 5"
        :key="number"
        type="button"
        class="rating__circle"
        :class="{ selected: rating === number }"
        :aria-pressed="rating === number"
        @click="rating = number"
      >
        {{ number }}
      </button>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use "../../styles/variables" as v;

.rating {
  margin-bottom: 20px;

  &__options {
    display: flex;
    gap: 12px;
    margin-top: 12px;
  }

  &__circle {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    border: 1px solid v.$color-primary;
    background: v.$color-white;
    cursor: pointer;

    &:hover {
      background: v.$color-cream;
    }

    &.selected {
      background: v.$color-primary;
      color: v.$color-white;
    }
  }
}
</style>
