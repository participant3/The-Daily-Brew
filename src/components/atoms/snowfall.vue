<template>
  <div class="snowfall" aria-hidden="true">
    <span v-for="number in 50" :key="number" class="snowflake"></span>
  </div>
</template>

<style scoped lang="scss">
@use "sass:math";

.snowfall {
  position: fixed;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
  z-index: 100;
}

.snowflake {
  position: absolute;
  top: -10px;
  width: 5px;
  height: 5px;
  background: white;
  border-radius: 50%;
  animation: fall linear infinite;
}

@for $i from 1 through 50 {
  .snowflake:nth-child(#{$i}) {
    left: math.random(100) * 1%;
    animation-duration: (math.random(5) + 3) * 1s;
    animation-delay: math.random(8) * -1s;
  }
}

@keyframes fall {
  from {
    transform: translateY(0);
  }

  to {
    transform: translateY(105vh);
  }
}

@media (prefers-reduced-motion: reduce) {
  .snowfall {
    display: none;
  }
}
</style>
