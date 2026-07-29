<template>
  <div class="task-item" :class="{ completed: task.completed }">
    <!-- 复选框 -->
    <div class="task-checkbox" @click="handleToggle">
      <span v-if="task.completed" class="check-icon">✓</span>
    </div>

    <!-- 任务内容 -->
    <div class="task-content">
      <div class="task-header">
        <h4 class="task-title">{{ task.title }}</h4>
        <span class="priority-tag" :class="`priority-${task.priority}`">
          {{ priorityText }}
        </span>
      </div>
      <p class="task-desc">{{ task.description }}</p>
      <div class="task-meta">
        <span class="meta-item">
          <span class="meta-icon">📁</span>
          {{ categoryText }}
        </span>
        <span class="meta-item">
          <span class="meta-icon">📅</span>
          {{ task.deadline }}
        </span>
      </div>
    </div>

    <!-- 操作按钮 -->
    <div class="task-actions">
      <button class="action-btn edit-btn" @click="handleEdit">✏️</button>
      <button class="action-btn delete-btn" @click="handleDelete">🗑️</button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

// Props 定义 —— 父组件传进来的数据
const props = defineProps({
  task: {
    type: Object,
    required: true,
  },
})

// Emit 定义 —— 向父组件发送事件
const emit = defineEmits(['toggle', 'edit', 'delete'])

// 优先级文字映射
const priorityText = computed(() => {
  const map = { high: '高优先级', medium: '中优先级', low: '低优先级' }
  return map[props.task.priority] || '中优先级'
})

// 分类文字映射
const categoryText = computed(() => {
  const map = { work: '工作', study: '学习', life: '生活' }
  return map[props.task.category] || '未分类'
})

// 切换完成状态
const handleToggle = () => {
  emit('toggle', props.task.id)
}

// 编辑任务
const handleEdit = () => {
  emit('edit', props.task.id)
}

// 删除任务
const handleDelete = () => {
  emit('delete', props.task.id)
}
</script>

<style scoped>
.task-item {
  display: flex;
  align-items: flex-start;
  padding: 16px;
  background: #fff;
  border-radius: 12px;
  margin-bottom: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  transition: all 0.2s ease;
  border: 1px solid transparent;
}

.task-item:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transform: translateY(-2px);
  border-color: #e8e8e8;
}

.task-item.completed {
  opacity: 0.6;
}

.task-item.completed .task-title {
  text-decoration: line-through;
  color: #999;
}

.task-checkbox {
  width: 22px;
  height: 22px;
  border: 2px solid #ddd;
  border-radius: 6px;
  margin-right: 14px;
  margin-top: 2px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: all 0.2s;
}

.task-checkbox:hover {
  border-color: #667eea;
}

.task-item.completed .task-checkbox {
  background: #667eea;
  border-color: #667eea;
}

.check-icon {
  color: white;
  font-size: 14px;
  font-weight: bold;
}

.task-content {
  flex: 1;
  min-width: 0;
}

.task-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
}

.task-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin: 0;
  flex: 1;
}

.priority-tag {
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 4px;
  font-weight: 500;
  margin-left: 12px;
  flex-shrink: 0;
}

.priority-high {
  background: #fff1f0;
  color: #f5222d;
}

.priority-medium {
  background: #fff7e6;
  color: #fa8c16;
}

.priority-low {
  background: #f6ffed;
  color: #52c41a;
}

.task-desc {
  font-size: 14px;
  color: #666;
  margin: 0 0 10px;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.task-meta {
  display: flex;
  gap: 16px;
}

.meta-item {
  font-size: 12px;
  color: #999;
  display: flex;
  align-items: center;
}

.meta-icon {
  margin-right: 4px;
}

.task-actions {
  display: flex;
  gap: 8px;
  opacity: 0;
  transition: opacity 0.2s;
}

.task-item:hover .task-actions {
  opacity: 1;
}

.action-btn {
  width: 32px;
  height: 32px;
  border: none;
  background: #f5f5f5;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.action-btn:hover {
  transform: scale(1.1);
}

.edit-btn:hover {
  background: #e6f7ff;
}

.delete-btn:hover {
  background: #fff1f0;
}
</style>