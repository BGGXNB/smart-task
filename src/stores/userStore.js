import { reactive, computed } from 'vue'
import { getStorage, setStorage, removeStorage } from '../utils/storage.js'

// ========== State ==========
const state = reactive({
  // 当前登录用户信息（从 localStorage 恢复）
  user: getStorage('user', null),
})

// ========== Getters ==========
// 是否已登录
const isLoggedIn = computed(() => !!state.user)

// 用户名
const username = computed(() => state.user?.username || '用户')

// ========== Actions ==========

/**
 * 注册功能
 * @param {Object} userData - { username, password }
 * @returns {Object} { success: boolean, message: string }
 */
const register = (userData) => {
  // 从 localStorage 获取已注册的用户列表
  const users = getStorage('users', [])

  // 检查用户名是否已存在
  if (users.find(u => u.username === userData.username)) {
    return { success: false, message: '用户名已存在' }
  }

  // 保存新用户（真实项目密码要加密，这里简化处理）
  users.push({
    id: Date.now(),
    username: userData.username,
    password: userData.password,  // ⚠️ 真实项目绝对不能明文存密码
    createdAt: new Date().toISOString(),
  })

  setStorage('users', users)
  return { success: true, message: '注册成功' }
}

/**
 * 登录功能
 * @param {Object} loginData - { username, password }
 * @returns {Object} { success: boolean, message: string }
 */
const login = (loginData) => {
  const users = getStorage('users', [])

  // 查找用户
  const user = users.find(u => u.username === loginData.username)

  if (!user) {
    return { success: false, message: '用户不存在' }
  }

  if (user.password !== loginData.password) {
    return { success: false, message: '密码错误' }
  }

  // 登录成功，保存用户信息（不存密码）
  state.user = {
    id: user.id,
    username: user.username,
  }

  // 持久化到 localStorage
  setStorage('user', state.user)
  return { success: true, message: '登录成功' }
}

/**
 * 退出登录
 */
const logout = () => {
  state.user = null
  removeStorage('user')
}

// ========== 导出 ==========
export const useUserStore = () => {
  return {
    state,
    isLoggedIn,
    username,
    register,
    login,
    logout,
  }
}