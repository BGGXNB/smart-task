import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { mockTasks } from '../utils/mockData.js'
import { getStorage, setStorage } from '../utils/storage.js'

/**
 * 任务 Store —— 全局管理任务数据
 *
 * 用法：
 *   const taskStore = useTaskStore()
 *   taskStore.tasks          // 访问 state
 *   taskStore.finishedCount  // 访问 getters
 *   taskStore.addTask(task)  // 调用 actions
 */
export const useTaskStore = defineStore('task', () => {
  // ========== State（状态）==========
  const tasks = ref(getStorage('tasks', [...mockTasks]))

  // ========== Getters（计算属性）==========
  // 任务总数
  const totalCount = computed(() => tasks.value.length)

  // 已完成任务数
  const finishedCount = computed(() => {
    return tasks.value.filter(t => t.completed).length
  })

  // 未完成任务数
  const unfinishedCount = computed(() => {
    return tasks.value.filter(t => !t.completed).length
  })

  // 按分类统计
  const countByCategory = computed(() => {
    return {
      all: tasks.value.length,
      work: tasks.value.filter(t => t.category === 'work').length,
      study: tasks.value.filter(t => t.category === 'study').length,
      life: tasks.value.filter(t => t.category === 'life').length,
    }
  })

  // ========== Actions（方法）==========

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
    tasks.value.unshift(newTask)
    saveToStorage()
  }

  // 更新任务
  const updateTask = (id, data) => {
    const index = tasks.value.findIndex(t => t.id === id)
    if (index !== -1) {
      tasks.value[index] = { ...tasks.value[index], ...data }
      saveToStorage()
    }
  }

  // 删除任务
  const removeTask = (id) => {
    tasks.value = tasks.value.filter(t => t.id !== id)
    saveToStorage()
  }

  // 切换完成状态
  const toggleTask = (id) => {
    const task = tasks.value.find(t => t.id === id)
    if (task) {
      task.completed = !task.completed
      saveToStorage()
    }
  }

  // 根据 ID 获取任务
  const getTaskById = (id) => {
    return tasks.value.find(t => t.id === id)
  }

  // 保存到 localStorage
  const saveToStorage = () => {
    setStorage('tasks', tasks.value)
  }

  // 返回所有需要暴露的属性和方法
  return {
    // state
    tasks,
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
})