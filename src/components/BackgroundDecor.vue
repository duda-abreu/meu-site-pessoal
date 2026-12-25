<template>
  <div class="background-decor" aria-hidden="true">
    <div class="decor borboleta borboleta-1"><PixelButterfly /></div>
    <div class="decor borboleta borboleta-2"><PixelButterfly /></div>
  </div>
</template>

<script>
import PixelButterfly from '@/components/PixelButterfly.vue'

export default {
  name: 'BackgroundDecor',
  components: {
    PixelButterfly
  }
}
</script>

<style scoped>
.background-decor {
  position: fixed;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  pointer-events: none;
  user-select: none;
}

.decor {
  position: absolute;
  animation: float-decor 7s ease-in-out infinite;
}

.borboleta {
  width: 42px;
  height: 32px;
  opacity: 0.55;
}

.borboleta-1 { top: 14%; right: 9%; animation-delay: 0.3s; }
.borboleta-2 { top: 72%; left: 8%; width: 34px; height: 26px; animation-delay: 1.6s; }

@keyframes float-decor {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-12px) rotate(6deg); }
}

@media (max-width: 900px) {
  .background-decor {
    display: none;
  }
}
</style>
