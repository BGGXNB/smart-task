<template>
  <div class="task-list">
    <!-- 列表头部 -->
    <div class="list-header">
      <h2 class="list-title">
        {{ listTitle }}
        <span class="task-count">{{ filteredTasks.length }} 项</span>
      </h2>
      <button class="add-btn" @click="openAddForm">
        <span class="add-icon">+</span>
        新建任务
      </button>
    </div>

    <!-- 任务列表 -->
    <transition-group name="task-item" tag="div" class="list-content">
      <TaskItem
        v-for="(task, index) in filteredTasks"
        :key="task.id"
        :task="task"
        :style="{ animationDelay: `${index * 0.05}s` }"
        @toggle="handleToggle"
        @edit="openEditForm"
        @delete="handleDelete"
      />
    </transition-group>

    <!-- 空状态 -->
    <div v-if="filteredTasks.length === 0" class="empty-state">
      <div class="empty-icon">📭</div>
      <p class="empty-text">没有匹配的任务</p>
    </div>

    <!-- 任务表单弹窗 -->
    <TaskForm
      :visible="formVisible"
      :task-data="currentTask"
      @close="closeForm"
      @submit="handleSubmit"
    />
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import TaskItem from './TaskItem.vue'
import TaskForm from './TaskForm.vue'
import { useTaskStore } from '../../stores/taskStorePinia.js'
import { useFilterStore } from '../../stores/filterStorePinia.js'

// 使用 Store
const taskStore = useTaskStore()
const filterStore = useFilterStore()

// 列表标题
const listTitle = computed(() => '我的任务')

// ========== 经过筛选+搜索+排序后的任务列表 ==========
const filteredTasks = computed(() => {
  let result = [...taskStore.tasks]

  // 1. 按状态筛选
  if (filterStore.status !== 'all') {
    result = filterStore.status === 'completed'
      ? result.filter(t => t.completed)
      : result.filter(t => !t.completed)
  }

  // 2. 按分类筛选
  if (filterStore.category !== 'all') {
    result = result.filter(t => t.category === filterStore.category)
  }

  // 3. 按关键词搜索
  if (filterStore.keyword) {
    const kw = filterStore.keyword.toLowerCase()
    result = result.filter(t =>
      t.title.toLowerCase().includes(kw) ||
      t.description.toLowerCase().includes(kw)
    )
  }

  // 4. 排序
  result = sortTasks(result, filterStore.sortBy)

  return result
})

// 排序方法
const sortTasks = (list, sortBy) => {
  const priorityMap = { high: 3, medium: 2, low: 1 }
  const sorted = [...list]

  switch (sortBy) {
    case 'priority':
      // 按优先级降序（高优先级在前）
      return sorted.sort((a, b) => priorityMap[b.priority] - priorityMap[a.priority])
    case 'deadline':
      // 按截止日期升序（快到期的在前）
      return sorted.sort((a, b) => new Date(a.deadline) - new Date(b.deadline))
    case 'createdAt':
      // 按创建时间降序（最新在前）
      return sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    default:
      return sorted
  }
}

// ========== 弹窗控制 ==========
const formVisible = ref(false)
const currentTask = ref(null)

const openAddForm = () => {
  currentTask.value = null
  formVisible.value = true
}

const openEditForm = (id) => {
  const task = taskStore.getTaskById(id)
  if (task) {
    currentTask.value = { ...task }
    formVisible.value = true
  }
}

const closeForm = () => {
  formVisible.value = false
  currentTask.value = null
}

const handleSubmit = (data) => {
  if (currentTask.value) {
    // 编辑模式
    taskStore.updateTask(currentTask.value.id, data)
  } else {
    // 新建模式
    taskStore.addTask(data)
  }
  closeForm()
}

// ========== 任务操作 ==========
const handleToggle = (id) => {
  taskStore.toggleTask(id)
}

const handleDelete = (id) => {
  if (confirm('确定要删除这个任务吗？')) {
    taskStore.removeTask(id)
  }
}
</script>

<style scoped>
.task-list {
  padding: 24px;
  min-height: 100%;
}

.list-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
}

.list-title {
  font-size: 24px;
  font-weight: 700;
  color: #333;
  margin: 0;
}

.task-count {
  font-size: 14px;
  color: #999;
  font-weight: 400;
  margin-left: 8px;
}

.add-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.add-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.add-icon {
  font-size: 18px;
  font-weight: bold;
}

.list-content {
  flex: 1;
}

.empty-state {
  text-align: center;
  padding: 80px 20px;
}

.empty-icon {
  font-size: 64px;
  margin-bottom: 16px;
}

.empty-text {
  font-size: 16px;
  color: #999;
  margin: 0;
}

/* 列表项入场动画 */
.task-item-enter-active {
  animation: slideUp 0.4s ease both;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* 列表项离场动画 */
.task-item-leave-active {
  animation: slideDown 0.3s ease both;
}

@keyframes slideDown {
  from {
    opacity: 1;
    transform: translateY(0);
  }
  to {
    opacity: 0;
    transform: translateY(-20px);
  }
}
</style>