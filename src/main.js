import { createApp } from 'vue'
import './styles/index.css'  // 全局样式
import { createPinia } from 'pinia'
import router from './router/index.js'  // 引入路由
import './styles/variables.css'  // 全局样式变量
import App from './App.vue'

const app = createApp(App)
const pinia = createPinia()
app.use(pinia)
app.use(router)
app.mount('#app')