<template>
  <!-- 移动端遮罩层 -->
  <div
    v-if="mobileOpen"
    class="sidebar-overlay"
    @click="closeMobileSidebar"
  ></div>

  <!-- 侧边栏 -->
  <aside class="app-sidebar" :class="{ 'mobile-open': mobileOpen }">
    <!-- 状态筛选区 -->
    <div class="sidebar-section">
      <h3 class="section-title">任务状态</h3>
      <ul class="nav-list">
        <li
          v-for="item in statusList"
          :key="item.value"
          class="nav-item"
          :class="{ active: filterStore.status === item.value }"
          @click="handleStatusClick(item.value)"
        >
          <span class="nav-icon">{{ item.icon }}</span>
          <span class="nav-label">{{ item.label }}</span>
          <span class="nav-count">{{ getStatusCount(item.value) }}</span>
        </li>
      </ul>
    </div>

    <!-- 分类区 -->
    <div class="sidebar-section">
      <h3 class="section-title">任务分类</h3>
      <ul class="nav-list">
        <li
          v-for="item in categoryList"
          :key="item.value"
          class="nav-item"
          :class="{ active: filterStore.category === item.value }"
          @click="handleCategoryClick(item.value)"
        >
          <span class="nav-icon">{{ item.icon }}</span>
          <span class="nav-label">{{ item.label }}</span>
          <span class="nav-count">{{ getCategoryCount(item.value) }}</span>
        </li>
      </ul>
    </div>

    <!-- 排序区 -->
    <div class="sidebar-section">
      <h3 class="section-title">排序方式</h3>
      <select v-model="sortBy" class="sort-select">
        <option value="default">默认</option>
        <option value="priority">优先级</option>
        <option value="deadline">截止日期</option>
        <option value="createdAt">创建时间</option>
      </select>
    </div>

    <!-- 底部信息 -->
    <div class="sidebar-footer">
      <!-- ★ 新增：数据统计入口 -->
      <router-link to="/stats" class="stats-link" active-class="active">
        <span class="stats-icon">📊</span>
        <span class="stats-label">数据统计</span>
      </router-link>

      <p class="footer-text">共 {{ taskStore.totalCount }} 个任务</p>
    </div>
  </aside>
</template>

<script setup>
import { computed } from 'vue'
import { useFilterStore } from '../../stores/filterStorePinia.js'
import { useTaskStore } from '../../stores/taskStorePinia.js'

const props = defineProps({
  mobileOpen: { type: Boolean, default: false },
})

const emit = defineEmits(['close-mobile'])

const filterStore = useFilterStore()
const taskStore = useTaskStore()

const sortBy = computed({
  get: () => filterStore.sortBy,
  set: (val) => filterStore.setSortBy(val),
})

const statusList = [
  { value: 'all', label: '全部任务', icon: '📋' },
  { value: 'active', label: '进行中', icon: '⏳' },
  { value: 'completed', label: '已完成', icon: '✅' },
]

const categoryList = [
  { value: 'all', label: '全部分类', icon: '📁' },
  { value: 'work', label: '工作', icon: '💼' },
  { value: 'study', label: '学习', icon: '📚' },
  { value: 'life', label: '生活', icon: '🏠' },
]

const getStatusCount = (value) => {
  switch (value) {
    case 'all': return taskStore.totalCount
    case 'active': return taskStore.unfinishedCount
    case 'completed': return taskStore.finishedCount
    default: return 0
  }
}

const getCategoryCount = (value) => {
  return taskStore.countByCategory[value] || 0
}

const handleStatusClick = (value) => {
  filterStore.setStatus(value)
  if (props.mobileOpen) emit('close-mobile')
}

const handleCategoryClick = (value) => {
  filterStore.setCategory(value)
  if (props.mobileOpen) emit('close-mobile')
}

const closeMobileSidebar = () => {
  emit('close-mobile')
}
</script>

<style scoped>
/* ========== PC 端样式 ========== */
.app-sidebar {
  width: 240px;
  background: #fff;
  border-right: 1px solid #e8e8e8;
  position: fixed;
  top: 60px;
  left: 0;
  bottom: 0;
  display: flex;
  flex-direction: column;
  padding: 16px 0;
  overflow-y: auto;
  z-index: 50;
  transition: transform 0.3s ease;
}

.sidebar-section {
  margin-bottom: 24px;
}

.section-title {
  font-size: 13px;
  color: #999;
  font-weight: 500;
  margin: 0 20px 12px;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.nav-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.nav-item {
  display: flex;
  align-items: center;
  padding: 10px 20px;
  cursor: pointer;
  transition: all 0.2s ease;
  border-left: 3px solid transparent;
}

.nav-item:hover {
  background: #f5f7fa;
}

.nav-item.active {
  background: #eef1ff;
  border-left-color: var(--primary-color);
  color: var(--primary-color);
  font-weight: 500;
}

.nav-icon {
  font-size: 18px;
  margin-right: 12px;
}

.nav-label {
  flex: 1;
  font-size: 14px;
}

.nav-count {
  font-size: 12px;
  color: #999;
  background: #f0f0f0;
  padding: 2px 8px;
  border-radius: 10px;
}

.nav-item.active .nav-count {
  background: var(--primary-color);
  color: white;
}

.sort-select {
  margin: 0 20px;
  padding: 8px 12px;
  border: 1px solid #d9d9d9;
  border-radius: 6px;
  font-size: 14px;
  background: white;
  cursor: pointer;
  outline: none;
  transition: border-color 0.2s;
}

.sort-select:focus {
  border-color: #667eea;
}

.sidebar-footer {
  margin-top: auto;
  padding: 16px 20px;
  border-top: 1px solid #e8e8e8;
}

/* ★ 新增：统计链接样式 */
.stats-link {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 20px;
  color: #333;
  text-decoration: none;
  border-radius: 8px;
  margin-bottom: 12px;
  transition: all 0.2s;
  border-left: 3px solid transparent;
}

.stats-link:hover {
  background: #f5f7fa;
}

.stats-link.active {
  background: #eef1ff;
  border-left-color: #667eea;
  color: #667eea;
  font-weight: 500;
}

.stats-icon {
  font-size: 18px;
}

.stats-label {
  font-size: 14px;
}

.footer-text {
  font-size: 13px;
  color: #999;
  margin: 0;
  text-align: center;
}

/* ========== 移动端适配 ========== */
@media screen and (max-width: 768px) {
  .app-sidebar {
    transform: translateX(-100%);
    box-shadow: 2px 0 8px rgba(0, 0, 0, 0.1);
  }

  .app-sidebar.mobile-open {
    transform: translateX(0);
  }
}

.sidebar-overlay {
  display: none;
}

@media screen and (max-width: 768px) {
  .sidebar-overlay {
    display: block;
    position: fixed;
    top: 60px;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 49;
    animation: fadeIn 0.3s ease;
  }
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
</style>