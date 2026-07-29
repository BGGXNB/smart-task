import { createRouter, createWebHistory ,createWebHashHistory} from 'vue-router'
import { useUserStore } from '../stores/userStore.js'

// 路由表：URL → 组件 的映射关系
const routes = [
  {
    path: '/login',
    name: 'login',
    component: () => import('../views/LoginView.vue'),
    meta: { requiresAuth: false, title: '登录' },
  },
  {
    path: '/register',
    name: 'register',
    component: () => import('../views/RegisterView.vue'),
    meta: { requiresAuth: false, title: '注册' },
  },
  {
    path: '/',
    component: () => import('../views/LayoutView.vue'),
    meta: { requiresAuth: true },
    redirect: '/tasks',  // 访问 / 时自动跳转到 /tasks
    children: [
      {
        path: 'tasks',
        name: 'tasks',
        component: () => import('../views/HomeView.vue'),
        meta: { title: '任务列表' },
      },
      {
        path: 'stats',
        name: 'stats',
        component: () => import('../views/StatsView.vue'),
        meta: { title: '数据统计' },
      },
      {
        path: 'about',
        name: 'about',
        component: () => import('../views/AboutView.vue'),
        meta: { title: '关于' },
      },
    ],
  },
  {
    path: '/:pathMatch(.*)*',  // 404 路由
    name: 'not-found',
    component: () => import('../views/NotFoundView.vue'),
  },
]

// 创建路由实例
const router = createRouter({
  history: createWebHistory(),  // 使用 HTML5 History 模式
  routes,
})

// 全局前置守卫（路由拦截）
router.beforeEach((to, from, next) => {
  // 设置页面标题
  document.title = to.meta.title ? `${to.meta.title} - SmartTask` : 'SmartTask'

  const userStore = useUserStore()
  const isLoggedIn = userStore.isLoggedIn.value
  // console.log('路由守卫：目标路由', to.name, '是否需要登录', to.meta.requiresAuth, '当前登录状态', isLoggedIn, '当前路由', userStore.isLoggedIn)

  // 判断目标路由是否需要登录
  if (to.meta.requiresAuth && !isLoggedIn) {
    // 需要登录但没登录 → 跳转登录页
    next({ name: 'login' })
  } else if ((to.name === 'login' || to.name === 'register') && isLoggedIn) {
    // 已登录还想去登录/注册页 → 跳转首页
    next({ name: 'tasks' })
  } else {
    // 其他情况正常放行
    next()
  }
})

export default router