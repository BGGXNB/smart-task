<template>
  <div class="stat-card" :style="{ borderTopColor: color }">
    <div class="stat-icon" :style="{ background: color + '20', color }">
      {{ icon }}
    </div>
    <div class="stat-content">
      <p class="stat-title">{{ title }}</p>
      <p class="stat-value" :style="{ color }">{{ value }}</p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: { type: String, required: true },
  value: { type: [String, Number], required: true },
  icon: { type: String, default: '📊' },
  color: { type: String, default: '#667eea' },
})
</script>

<style scoped>
.stat-card {
  display: flex;
  align-items: center;
  gap: 16px;
  background: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  border-top: 4px solid #667eea;
  transition: all 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
}

.stat-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  flex-shrink: 0;
}

.stat-content {
  flex: 1;
}

.stat-title {
  font-size: 14px;
  color: #999;
  margin: 0 0 6px;
}

.stat-value {
  font-size: 28px;
  font-weight: 700;
  margin: 0;
}
</style>