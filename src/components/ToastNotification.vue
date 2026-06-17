<template>
  <Teleport to="body">
    <Transition name="toast">
      <div class="toast" v-if="visible">
        <span class="toast-icon">{{ icon }}</span>
        <span>{{ message }}</span>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
defineProps({
  visible: Boolean,
  message: String,
  icon: { type: String, default: '✅' },
})
</script>

<style scoped>
.toast {
  position: fixed; bottom: 24px; right: 24px; z-index: 999;
  background: var(--ink); color: white;
  padding: 14px 20px; border-radius: 12px;
  font-size: 0.88rem; font-weight: 500;
  display: flex; align-items: center; gap: 10px;
  box-shadow: 0 8px 32px rgba(0,0,0,0.3);
  pointer-events: none;
}
.toast-icon { font-size: 1rem; }

.toast-enter-active, .toast-leave-active { transition: all .3s ease; }
.toast-enter-from, .toast-leave-to { opacity: 0; transform: translateY(10px); }
</style>
