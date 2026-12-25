<script setup lang="ts">
defineProps<{
  image: string;
  alt: string;
  name: string;
}>();
</script>

<template>
  <div class="coffee-card">
    <img
      class="image"
      :src="image"
      :alt="alt"
      loading="lazy"
    />
    <p class="name">{{ name }}</p>
  </div>
</template>

<style scoped lang="scss">
@use "../../styles/variables" as v;

.coffee-card {
  .image {
    display: block;
    width: 100%;
    aspect-ratio: 4 / 5;
    object-fit: cover;
    border-radius: v.$radius-lg;
    box-shadow: 0 8px 18px -6px rgba(v.$color-primary, 0.32);
  }

  .name {
    margin-top: v.$spacing-md;
    font-size: clamp(16px, 1.5vw, 20px);
    font-weight: 700;
  }
}
</style>