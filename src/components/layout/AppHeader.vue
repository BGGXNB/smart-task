<template>
  <header class="app-header">
    <!-- 左侧：汉堡菜单 + Logo + 导航 -->
    <div class="header-left">
      <button class="menu-btn" @click="toggleSidebar">
        <span class="menu-icon">☰</span>
      </button>
      <div class="logo">✅</div>
      <h1 class="app-title">SmartTask</h1>

      <!-- ★ 新增：PC 端导航菜单 -->
      <nav class="nav-menu">
        <router-link to="/tasks" class="nav-link" active-class="active">
          任务
        </router-link>
        <router-link to="/stats" class="nav-link" active-class="active">
          统计
        </router-link>
        <router-link to="/about" class="nav-link" active-class="active">
          关于
        </router-link>
      </nav>
    </div>

    <!-- 中间搜索框（PC 端显示，移动端隐藏） -->
    <div class="header-center">
      <div class="search-box">
        <span class="search-icon">🔍</span>
        <input
          v-model="searchKeyword"
          type="text"
          placeholder="搜索任务..."
          class="search-input"
        />
        <button v-if="searchKeyword" class="clear-btn" @click="clearSearch">×</button>
      </div>
    </div>

    <!-- 右侧用户信息 -->
    <div class="header-right">
      <div class="user-info" @click="showMenu = !showMenu">
        <div class="user-avatar">👤</div>
        <span class="user-name">{{ userStore.username.value }}</span>
        <div v-if="showMenu" class="user-menu" @click.stop>
          <div class="menu-item" @click="handleLogout">🚪 退出登录</div>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useFilterStore } from '../../stores/filterStore.js'
import { useUserStore } from '../../stores/userStore.js'

const router = useRouter()
const filterStore = useFilterStore()
const userStore = useUserStore()

// 搜索
const searchKeyword = ref(filterStore.state.keyword)
watch(searchKeyword, (newVal) => {
  filterStore.setKeyword(newVal)
})
const clearSearch = () => {
  searchKeyword.value = ''
}

// 用户菜单
const showMenu = ref(false)

const handleLogout = () => {
  if (confirm('确定要退出登录吗？')) {
    userStore.logout()
    showMenu.value = false
    router.push('/login')
  }
}

// 点击汉堡菜单
const emit = defineEmits(['toggle-sidebar'])
const toggleSidebar = () => {
  emit('toggle-sidebar')
}
</script>

<style scoped>
.app-header {
  height: 60px;
  background: var(--primary-gradient);
  color: white;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.menu-btn {
  display: none;
  width: 36px;
  height: 36px;
  border: none;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 6px;
  color: white;
  font-size: 18px;
  cursor: pointer;
  align-items: center;
  justify-content: center;
  transition: background 0.2s;
}

.menu-btn:hover {
  background: rgba(255, 255, 255, 0.3);
}

.logo {
  font-size: 28px;
}

.app-title {
  font-size: 20px;
  font-weight: 600;
  margin: 0;
  letter-spacing: 1px;
}

/* ★ 新增：导航菜单 */
.nav-menu {
  display: flex;
  gap: 8px;
  margin-left: 32px;
}

.nav-link {
  padding: 6px 16px;
  color: rgba(255, 255, 255, 0.8);
  text-decoration: none;
  border-radius: 6px;
  font-size: 14px;
  transition: all 0.2s;
}

.nav-link:hover {
  color: white;
  background: rgba(255, 255, 255, 0.15);
}

.nav-link.active {
  color: white;
  background: rgba(255, 255, 255, 0.25);
  font-weight: 500;
}

.header-center {
  flex: 1;
  max-width: 400px;
  margin: 0 40px;
}

.search-box {
  display: flex;
  align-items: center;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  padding: 8px 16px;
  backdrop-filter: blur(10px);
  transition: all 0.2s;
}

.search-input {
  flex: 1;
  background: transparent;
  border: none;
  outline: none;
  color: white;
  font-size: 14px;
}

.search-input::placeholder {
  color: rgba(255, 255, 255, 0.7);
}

.clear-btn {
  width: 20px;
  height: 20px;
  border: none;
  background: rgba(255, 255, 255, 0.3);
  color: white;
  border-radius: 50%;
  font-size: 14px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-left: 8px;
}

.header-right {
  display: flex;
  align-items: center;
}

.user-info {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 20px;
  transition: background 0.3s;
}

.user-info:hover {
  background: rgba(255, 255, 255, 0.15);
}

.user-avatar {
  width: 32px;
  height: 32px;
  background: rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
}

.user-name {
  font-size: 14px;
  font-weight: 500;
}

.user-menu {
  position: absolute;
  top: 100%;
  right: 0;
  margin-top: 8px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  min-width: 120px;
  overflow: hidden;
}

.menu-item {
  padding: 10px 16px;
  font-size: 14px;
  color: #333;
  cursor: pointer;
  transition: background 0.2s;
}

.menu-item:hover {
  background: #f5f7fa;
}

/* ========== 移动端适配 ========== */
@media screen and (max-width: 768px) {
  .app-header {
    padding: 0 16px;
  }

  .menu-btn {
    display: flex;
  }

  .app-title {
    font-size: 18px;
  }

  /* ★ 移动端隐藏导航菜单 */
  .nav-menu {
    display: none;
  }

  .header-center {
    display: none;
  }

  .user-name {
    display: none;
  }
}
</style>