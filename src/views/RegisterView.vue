<template>
  <div class="register-page">
    <div class="register-card">
      <!-- Logo 和标题 -->
      <div class="register-header">
        <div class="logo">✅</div>
        <h1 class="title">SmartTask</h1>
        <p class="subtitle">创建新账户</p>
      </div>

      <!-- 注册表单 -->
      <form class="register-form" @submit.prevent="handleRegister">
        <!-- 用户名 -->
        <div class="form-item">
          <label class="form-label">用户名</label>
          <input
            v-model.trim="form.username"
            type="text"
            class="form-input"
            :class="{ error: errors.username }"
            placeholder="3-20 个字符"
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
            placeholder="6-20 个字符"
          />
          <span v-if="errors.password" class="error-msg">{{ errors.password }}</span>
        </div>

        <!-- 确认密码 -->
        <div class="form-item">
          <label class="form-label">确认密码</label>
          <input
            v-model.trim="form.confirmPassword"
            type="password"
            class="form-input"
            :class="{ error: errors.confirmPassword }"
            placeholder="再次输入密码"
          />
          <span v-if="errors.confirmPassword" class="error-msg">{{ errors.confirmPassword }}</span>
        </div>

        <!-- 错误提示 -->
        <div v-if="registerError" class="register-error">
          {{ registerError }}
        </div>

        <!-- 提交按钮 -->
        <button type="submit" class="submit-btn" :disabled="loading">
          {{ loading ? '注册中...' : '注 册' }}
        </button>
      </form>

      <!-- 底部链接 -->
      <div class="register-footer">
        已有账号？
        <router-link to="/login" class="link">去登录 →</router-link>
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
  confirmPassword: '',
})

// 验证错误
const errors = reactive({
  username: '',
  password: '',
  confirmPassword: '',
})

const registerError = ref('')
const loading = ref(false)

// 表单验证
const validate = () => {
  let valid = true
  errors.username = ''
  errors.password = ''
  errors.confirmPassword = ''

  // 用户名验证
  if (!form.username) {
    errors.username = '请输入用户名'
    valid = false
  } else if (form.username.length < 3 || form.username.length > 20) {
    errors.username = '用户名长度为 3-20 个字符'
    valid = false
  }

  // 密码验证
  if (!form.password) {
    errors.password = '请输入密码'
    valid = false
  } else if (form.password.length < 6 || form.password.length > 20) {
    errors.password = '密码长度为 6-20 个字符'
    valid = false
  }

  // 确认密码验证
  if (!form.confirmPassword) {
    errors.confirmPassword = '请再次输入密码'
    valid = false
  } else if (form.password !== form.confirmPassword) {
    errors.confirmPassword = '两次输入的密码不一致'
    valid = false
  }

  return valid
}

// 处理注册
const handleRegister = async () => {
  registerError.value = ''

  if (!validate()) return

  loading.value = true

  setTimeout(() => {
    const result = userStore.register({
      username: form.username,
      password: form.password,
    })

    if (result.success) {
      // 注册成功，自动跳转登录页
      router.push('/login')
    } else {
      registerError.value = result.message
    }
    loading.value = false
  }, 500)
}
</script>

<style scoped>
.register-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
}

.register-card {
  width: 100%;
  max-width: 400px;
  background: white;
  border-radius: 16px;
  padding: 40px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
}

.register-header {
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

.register-form {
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

.register-error {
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

.register-footer {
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