import { reactive, computed } from 'vue'

// ========== State（状态）==========
const state = reactive({
  status: 'all',          // all / active / completed
  category: 'all',        // all / work / study / life
  sortBy: 'default',      // default / priority / deadline / createdAt
  keyword: '',            // 搜索关键词
})

// ========== Actions（方法）==========

const setStatus = (val) => {
  state.status = val
}

const setCategory = (val) => {
  state.category = val
}

const setSortBy = (val) => {
  state.sortBy = val
}

const setKeyword = (val) => {
  state.keyword = val
}

const reset = () => {
  state.status = 'all'
  state.category = 'all'
  state.sortBy = 'default'
  state.keyword = ''
}

// ========== 导出 ==========
export const useFilterStore = () => {
  return {
    // 直接暴露整个 state（方便访问所有属性）
    state,
    // 也可以单独导出，用起来更方便
    status: computed(() => state.status),
    category: computed(() => state.category),
    sortBy: computed(() => state.sortBy),
    keyword: computed(() => state.keyword),
    // actions
    setStatus,
    setCategory,
    setSortBy,
    setKeyword,
    reset,
  }
}