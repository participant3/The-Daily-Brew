<script setup lang="ts">
defineProps<{ rating: number }>();
</script>

<template>
  <div role="img" :aria-label="`${rating} out of 5 stars`">
    <span aria-hidden="true">{{ "★".repeat(rating) }}</span>
  </div>
</template>
