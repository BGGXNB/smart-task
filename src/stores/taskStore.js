import { reactive, computed } from 'vue'
import { mockTasks } from '../utils/mockData.js'
import { getStorage, setStorage } from '../utils/storage.js'

// ========== State（状态）==========
// reactive 创建响应式对象（对象/数组用 reactive，基本类型用 ref）
const state = reactive({
  tasks: getStorage('tasks', [...mockTasks]),
})

// ========== Getters（计算属性）==========
// 任务总数
const totalCount = computed(() => state.tasks.length)

// 已完成任务数
const finishedCount = computed(() => {
  return state.tasks.filter(t => t.completed).length
})

// 未完成任务数
const unfinishedCount = computed(() => {
  return state.tasks.filter(t => !t.completed).length
})

// 按分类统计
const countByCategory = computed(() => {
  return {
    all: state.tasks.length,
    work: state.tasks.filter(t => t.category === 'work').length,
    study: state.tasks.filter(t => t.category === 'study').length,
    life: state.tasks.filter(t => t.category === 'life').length,
  }
})

// ========== Actions（方法）==========

// 保存到 localStorage
const saveToStorage = () => {
  setStorage('tasks', state.tasks)
}

// 添加任务
const addTask = (data) => {
  const newTask = {
    id: Date.now(),
    ...data,
    completed: false,
    createdAt: new Date().toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    }).replace(/\//g, '-'),
  }
  state.tasks.unshift(newTask)
  saveToStorage()
}

// 更新任务
const updateTask = (id, data) => {
  const index = state.tasks.findIndex(t => t.id === id)
  if (index !== -1) {
    state.tasks[index] = { ...state.tasks[index], ...data }
    saveToStorage()
  }
}

// 删除任务
const removeTask = (id) => {
  const index = state.tasks.findIndex(t => t.id === id)
  if (index !== -1) {
    state.tasks.splice(index, 1)
    saveToStorage()
  }
}

// 切换完成状态
const toggleTask = (id) => {
  const task = state.tasks.find(t => t.id === id)
  if (task) {
    task.completed = !task.completed
    saveToStorage()
  }
}

// 根据 ID 获取任务
const getTaskById = (id) => {
  return state.tasks.find(t => t.id === id)
}

// ========== 导出（所有组件都能 import 用）==========
export const useTaskStore = () => {
  return {
    // state —— 通过 state.xxx 访问
    state,
    // 也可以直接把 tasks 暴露出去，用起来更方便
    tasks: computed(() => state.tasks),
    // getters
    totalCount,
    finishedCount,
    unfinishedCount,
    countByCategory,
    // actions
    addTask,
    updateTask,
    removeTask,
    toggleTask,
    getTaskById,
  }
}