<template>
  <div class="loading-wrapper" :class="{ 'full-page': fullPage }">
    <div class="spinner">
      <div class="spinner-ring"></div>
      <p v-if="text" class="loading-text">{{ text }}</p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  text: { type: String, default: '' },
  fullPage: { type: Boolean, default: false },
})
</script>

<style scoped>
.loading-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
}

.loading-wrapper.full-page {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.9);
  z-index: 9999;
}

.spinner {
  text-align: center;
}

.spinner-ring {
  width: 40px;
  height: 40px;
  margin: 0 auto 12px;
  border: 3px solid #f0f0f0;
  border-top-color: #667eea;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

.loading-text {
  font-size: 14px;
  color: #999;
  margin: 0;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>
