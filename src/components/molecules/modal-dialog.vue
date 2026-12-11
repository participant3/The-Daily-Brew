<script setup lang="ts">
import CloseButton from "../atoms/close-button.vue";
import { onMounted, onUnmounted } from "vue";

const props = defineProps<{
  isOpen: boolean;
  title: string;
  closeLabel: string;
}>();

const emit = defineEmits<{
  closed: [];
}>();

function closeOnEscape(event: KeyboardEvent) {
  if (event.key === "Escape" && props.isOpen) {
    emit("closed");
  }
}

onMounted(() => {

  window.addEventListener("keydown", closeOnEscape);
});

onUnmounted(() => {
  window.removeEventListener("keydown", closeOnEscape);
});
</script>

<template>
  <Transition name="slide">
    <aside v-if="isOpen" class="side-drawer" :aria-label="title">
      <div class="side-drawer__header">
        <h2>{{ title }}</h2>

        <CloseButton :label="closeLabel" @click="emit('closed')" />
      </div>

      <slot />
    </aside>
  </Transition>
</template>

<style scoped lang="scss">
@use "../../styles/variables" as v;

.side-drawer {
  position: fixed;
  top: 0;
  right: 0;
  width: 400px;
  max-width: 100%;
  height: 100dvh;
  box-sizing: border-box;
  padding: v.$spacing-lg;
  background: var(--side-drawer-background, #d8c5a1);
  z-index: 1000;

  display: flex;
  flex-direction: column;

  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
}

.slide-enter-active,
.slide-leave-active {
  transition: transform 0.22s ease;
}

.slide-enter-from,
.slide-leave-to {
  transform: translateX(100%);
}

@media (prefers-reduced-motion: reduce) {
  .slide-enter-active,
  .slide-leave-active {
    transition: none;
  }
}
</style>
