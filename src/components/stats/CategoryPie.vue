<template>
  <div ref="chartRef" class="category-pie"></div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import * as echarts from 'echarts'
import { useTaskStore } from '../../stores/taskStore.js'

const chartRef = ref(null)
const taskStore = useTaskStore()
let chartInstance = null

onMounted(() => {
  if (!chartRef.value) return

  chartInstance = echarts.init(chartRef.value)

  const data = [
    { value: taskStore.countByCategory.value.work, name: '工作', itemStyle: { color: '#667eea' } },
    { value: taskStore.countByCategory.value.study, name: '学习', itemStyle: { color: '#52c41a' } },
    { value: taskStore.countByCategory.value.life, name: '生活', itemStyle: { color: '#fa8c16' } },
  ]

  const option = {
    tooltip: {
      trigger: 'item',
      formatter: '{b}: {c} ({d}%)',  // 名称: 数量 (百分比)
    },
    legend: {
      bottom: '5%',
      left: 'center',
      itemWidth: 12,
      itemHeight: 12,
      textStyle: { color: '#666' },
    },
    series: [
      {
        type: 'pie',
        radius: ['40%', '70%'],  // 环形图（内半径40%，外半径70%）
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 8,
          borderColor: '#fff',
          borderWidth: 2,
        },
        label: {
          show: false,
          position: 'center',
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 18,
            fontWeight: 'bold',
            formatter: '{b}\n{d}%',
          },
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.2)',
          },
        },
        labelLine: { show: false },
        data,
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
.category-pie {
  width: 100%;
  height: 300px;
}
</style>