<template>
  <div class="login-page">
    <div class="login-card">
      <!-- Logo 和标题 -->
      <div class="login-header">
        <div class="logo">✅</div>
        <h1 class="title">SmartTask</h1>
        <p class="subtitle">登录你的账户</p>
      </div>

      <!-- 登录表单 -->
      <form class="login-form" @submit.prevent="handleLogin">
        <!-- 用户名 -->
        <div class="form-item">
          <label class="form-label">用户名</label>
          <input
            v-model.trim="form.username"
            type="text"
            class="form-input"
            :class="{ error: errors.username }"
            placeholder="请输入用户名"
          />
          <span v-if="errors.username" class="error-msg">{{ errors.username }}</span>
        </div>

        <!-- 密码 -->
        <div class="form-item">
          <label class="form-label">密码</label>
          <input
            v-model.trim="form.password"
            type="password"
            class="form-input"
            :class="{ error: errors.password }"
            placeholder="请输入密码"
          />
          <span v-if="errors.password" class="error-msg">{{ errors.password }}</span>
        </div>

        <!-- 错误提示 -->
        <div v-if="loginError" class="login-error">
          {{ loginError }}
        </div>

        <!-- 提交按钮 -->
        <button type="submit" class="submit-btn" :disabled="loading">
          {{ loading ? '登录中...' : '登 录' }}
        </button>
      </form>

      <!-- 底部链接 -->
      <div class="login-footer">
        还没有账号？
        <router-link to="/register" class="link">去注册 →</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/userStore.js'

const router = useRouter()
const userStore = useUserStore()

// 表单数据
const form = reactive({
  username: '',
  password: '',
})

// 表单验证错误
const errors = reactive({
  username: '',
  password: '',
})

// 登录错误提示
const loginError = ref('')
// 加载状态
const loading = ref(false)

// 表单验证
const validate = () => {
  let valid = true
  errors.username = ''
  errors.password = ''

  if (!form.username) {
    errors.username = '请输入用户名'
    valid = false
  }

  if (!form.password) {
    errors.password = '请输入密码'
    valid = false
  }

  return valid
}

// 处理登录
const handleLogin = async () => {
  loginError.value = ''

  // 1. 表单验证
  if (!validate()) return

  // 2. 显示加载状态
  loading.value = true

  // 3. 模拟网络延迟（真实项目这里是 API 请求）
  setTimeout(() => {
    const result = userStore.login({
      username: form.username,
      password: form.password,
    })

    if (result.success) {
      // 登录成功，跳转首页
      router.push('/tasks')
    } else {
      // 登录失败，显示错误
      loginError.value = result.message
    }
    loading.value = false
  }, 500)
}
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
}

.login-card {
  width: 100%;
  max-width: 400px;
  background: white;
  border-radius: 16px;
  padding: 40px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
}

.login-header {
  text-align: center;
  margin-bottom: 32px;
}

.logo {
  font-size: 48px;
  margin-bottom: 12px;
}

.title {
  font-size: 28px;
  font-weight: 700;
  color: #333;
  margin: 0 0 8px;
}

.subtitle {
  font-size: 14px;
  color: #999;
  margin: 0;
}

.login-form {
  margin-bottom: 24px;
}

.form-item {
  margin-bottom: 20px;
}

.form-label {
  display: block;
  font-size: 14px;
  color: #333;
  margin-bottom: 8px;
  font-weight: 500;
}

.form-input {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #d9d9d9;
  border-radius: 8px;
  font-size: 14px;
  outline: none;
  transition: all 0.2s;
  box-sizing: border-box;
}

.form-input:focus {
  border-color: #667eea;
  box-shadow: 0 0 0 2px rgba(102, 126, 234, 0.2);
}

.form-input.error {
  border-color: #f5222d;
}

.error-msg {
  display: block;
  font-size: 12px;
  color: #f5222d;
  margin-top: 4px;
}

.login-error {
  padding: 10px 16px;
  background: #fff2f0;
  border: 1px solid #ffccc7;
  border-radius: 8px;
  color: #f5222d;
  font-size: 13px;
  margin-bottom: 20px;
  text-align: center;
}

.submit-btn {
  width: 100%;
  padding: 12px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.submit-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.submit-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.login-footer {
  text-align: center;
  font-size: 14px;
  color: #999;
}

.link {
  color: #667eea;
  text-decoration: none;
  font-weight: 500;
}

.link:hover {
  text-decoration: underline;
}
</style>