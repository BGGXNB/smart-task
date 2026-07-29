<template>
  <div class="stats-view">
    <h2 class="page-title">📊 数据统计</h2>

    <!-- 统计卡片 -->
    <div class="stat-cards">
      <StatCard
        title="总任务"
        :value="taskStore.totalCount.value"
        icon="📋"
        color="#667eea"
      />
      <StatCard
        title="已完成"
        :value="taskStore.finishedCount.value"
        icon="✅"
        color="#52c41a"
      />
      <StatCard
        title="进行中"
        :value="taskStore.unfinishedCount.value"
        icon="⏳"
        color="#fa8c16"
      />
      <StatCard
        title="完成率"
        :value="completionRate + '%'"
        icon="📈"
        color="#1890ff"
      />
    </div>

    <!-- 图表区域 -->
    <div class="charts-row">
      <div class="chart-container">
        <h3 class="chart-title">📈 任务完成趋势</h3>
        <TrendChart />
      </div>
      <div class="chart-container">
        <h3 class="chart-title">🥧 任务分类分布</h3>
        <CategoryPie />
      </div>
    </div>

    <div class="charts-row">
      <div class="chart-container full-width">
        <h3 class="chart-title">📊 优先级分布</h3>
        <PriorityBar />
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useTaskStore } from '../stores/taskStore.js'
import StatCard from '../components/stats/StatCard.vue'
import TrendChart from '../components/stats/TrendChart.vue'
import CategoryPie from '../components/stats/CategoryPie.vue'
import PriorityBar from '../components/stats/PriorityBar.vue'

const taskStore = useTaskStore()

// 完成率
const completionRate = computed(() => {
  const total = taskStore.totalCount.value
  if (total === 0) return 0
  return Math.round((taskStore.finishedCount.value / total) * 100)
})
</script>

<style scoped>
.stats-view {
  padding: 24px;
}

.page-title {
  font-size: 24px;
  font-weight: 700;
  color: #333;
  margin: 0 0 24px;
}

.stat-cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}

.charts-row {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-bottom: 16px;
}

.chart-container {
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.chart-container.full-width {
  grid-column: 1 / -1;
}

.chart-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin: 0 0 16px;
}

/* 移动端适配 */
@media screen and (max-width: 768px) {
  .stat-cards {
    grid-template-columns: repeat(2, 1fr);
  }

  .charts-row {
    grid-template-columns: 1fr;
  }
}
</style>