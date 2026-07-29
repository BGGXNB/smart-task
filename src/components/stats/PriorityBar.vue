<template>
  <div ref="chartRef" class="priority-bar"></div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'
import * as echarts from 'echarts'
import { useTaskStore } from '../../stores/taskStore.js'

const chartRef = ref(null)
const taskStore = useTaskStore()
let chartInstance = null

// 计算各优先级的数量
const priorityData = computed(() => {
  const tasks = taskStore.state.tasks
  return {
    high: tasks.filter(t => t.priority === 'high').length,
    medium: tasks.filter(t => t.priority === 'medium').length,
    low: tasks.filter(t => t.priority === 'low').length,
  }
})

onMounted(() => {
  if (!chartRef.value) return

  chartInstance = echarts.init(chartRef.value)

  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      top: '10%',
      containLabel: true,
    },
    xAxis: {
      type: 'category',
      data: ['高优先级', '中优先级', '低优先级'],
      axisLine: { lineStyle: { color: '#e8e8e8' } },
      axisLabel: { color: '#666' },
      axisTick: { show: false },
    },
    yAxis: {
      type: 'value',
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: '#f0f0f0' } },
      axisLabel: { color: '#999' },
    },
    series: [
      {
        type: 'bar',
        barWidth: '40%',
        data: [
          {
            value: priorityData.value.high,
            itemStyle: { color: '#f5222d', borderRadius: [8, 8, 0, 0] },
          },
          {
            value: priorityData.value.medium,
            itemStyle: { color: '#fa8c16', borderRadius: [8, 8, 0, 0] },
          },
          {
            value: priorityData.value.low,
            itemStyle: { color: '#52c41a', borderRadius: [8, 8, 0, 0] },
          },
        ],
        label: {
          show: true,
          position: 'top',
          color: '#666',
          fontWeight: 'bold',
        },
      },
    ],
  }

  chartInstance.setOption(option)

  const handleResize = () => chartInstance?.resize()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  if (chartInstance) {
    chartInstance.dispose()
    chartInstance = null
  }
})
</script>

<style scoped>
.priority-bar {
  width: 100%;
  height: 300px;
}
</style>