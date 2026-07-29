<template>
  <div class="layout-container">
    <!-- 顶部导航栏 -->
    <AppHeader @toggle-sidebar="toggleSidebar" />

    <!-- 主体区域 -->
    <div class="layout-main">
      <!-- 侧边栏 -->
      <AppSidebar
        :mobile-open="mobileSidebarOpen"
        @close-mobile="closeSidebar"
      />

      <!-- 主内容区 -->
      <main class="layout-content">
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import AppHeader from '../components/layout/AppHeader.vue'
import AppSidebar from '../components/layout/AppSidebar.vue'

// 移动端侧边栏展开状态
const mobileSidebarOpen = ref(false)

const toggleSidebar = () => {
  mobileSidebarOpen.value = !mobileSidebarOpen.value
}

const closeSidebar = () => {
  mobileSidebarOpen.value = false
}
</script>

<style scoped>
.layout-container {
  min-height: 100vh;
}

.layout-main {
  display: flex;
  padding-top: 60px;
  min-height: 100vh;
}

.layout-content {
  flex: 1;
  margin-left: 240px;
  min-height: calc(100vh - 60px);
  overflow-y: auto;
  background: #f5f7fa;
}

/* ========== 移动端适配 ========== */
@media screen and (max-width: 768px) {
  .layout-content {
    margin-left: 0;  /* 移动端不需要给侧边栏留位置 */
  }
}

/* 路由切换动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>