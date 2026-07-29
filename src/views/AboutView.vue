<template>
  <div class="about-view">
    <h2>关于 SmartTask</h2>
    <div class="about-card">
      <p>SmartTask 是一个智能任务管理系统，帮助你高效管理日常任务。</p>
      <h3>技术栈</h3>
      <ul>
        <li>Vue 3 + Composition API</li>
        <li>Vue Router 4</li>
        <li>Vite 构建工具</li>
        <li>localStorage 持久化</li>
      </ul>
      <h3>功能特性</h3>
      <ul>
        <li>任务的增删改查</li>
        <li>状态/分类筛选</li>
        <li>关键词搜索</li>
        <li>多维度排序</li>
        <li>数据统计可视化</li>
      </ul>
    </div>
  </div>
</template>

<script setup>
</script>

<style scoped>
.about-view {
  padding: 24px;
  max-width: 800px;
}

.about-card {
  background: white;
  padding: 32px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.about-card p {
  color: #666;
  line-height: 1.8;
  margin-bottom: 20px;
}

.about-card h3 {
  color: #333;
  margin: 20px 0 12px;
}

.about-card ul {
  padding-left: 20px;
  color: #666;
  line-height: 2;
}
</style>