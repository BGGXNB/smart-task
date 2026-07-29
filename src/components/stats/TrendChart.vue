<template>
  <div ref="chartRef" class="trend-chart"></div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'
import * as echarts from 'echarts'
import { useTaskStore } from '../../stores/taskStore.js'

const chartRef = ref(null)
const taskStore = useTaskStore()
let chartInstance = null

// 生成最近 7 天的日期
const getLast7Days = () => {
  const days = []
  for (let i = 6; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)
    days.push(date.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' }))
  }
  return days
}

// 生成模拟的每日完成数据（真实项目从后端获取）
const getDailyData = () => {
  // 基于已有任务生成模拟数据
  return [2, 4, 3, 5, 7, 4, 6]  // 最近7天每天完成的任务数
}

onMounted(() => {
  if (!chartRef.value) return

  // 初始化图表
  chartInstance = echarts.init(chartRef.value)

  const option = {
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
      borderColor: '#e8e8e8',
      borderWidth: 1,
      textStyle: { color: '#333' },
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
      boundaryGap: false,
      data: getLast7Days(),
      axisLine: { lineStyle: { color: '#e8e8e8' } },
      axisLabel: { color: '#999' },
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
        name: '完成任务',
        type: 'line',
        smooth: true,  // 平滑曲线
        symbol: 'circle',
        symbolSize: 8,
        lineStyle: {
          color: '#667eea',
          width: 3,
        },
        itemStyle: {
          color: '#667eea',
          borderColor: '#fff',
          borderWidth: 2,
        },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(102, 126, 234, 0.3)' },
              { offset: 1, color: 'rgba(102, 126, 234, 0.05)' },
            ],
          },
        },
        data: getDailyData(),
      },
    ],
  }

  chartInstance.setOption(option)

  // 监听窗口大小变化
  const handleResize = () => chartInstance?.resize()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  // 清理：销毁图表实例，防止内存泄漏
  if (chartInstance) {
    chartInstance.dispose()
    chartInstance = null
  }
})
</script>

<style scoped>
.trend-chart {
  width: 100%;
  height: 300px;
}
</style>