import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useFilterStore = defineStore('filter', () => {
  // 状态
  const status = ref('all')          // all / active / completed
  const category = ref('all')        // all / work / study / life
  const sortBy = ref('default')      // default / priority / deadline / createdAt
  const keyword = ref('')            // 搜索关键词

  // 方法
  const setStatus = (val) => { status.value = val }
  const setCategory = (val) => { category.value = val }
  const setSortBy = (val) => { sortBy.value = val }
  const setKeyword = (val) => { keyword.value = val }

  // 重置所有筛选
  const reset = () => {
    status.value = 'all'
    category.value = 'all'
    sortBy.value = 'default'
    keyword.value = ''
  }

  return {
    status,
    category,
    sortBy,
    keyword,
    setStatus,
    setCategory,
    setSortBy,
    setKeyword,
    reset,
  }
})