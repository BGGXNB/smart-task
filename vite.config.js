// import { defineConfig } from 'vite'
// import vue from '@vitejs/plugin-vue'

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [vue()],
// })

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  plugins: [vue()],

  // 路径别名：@ 指向 src 目录
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },

  // 部署路径（默认是根路径 /
  // 如果部署到 GitHub Pages 的子路径，需要改成 /仓库名/
  base: '/smart-task/',  // 相对路径，兼容性最好
  //  base: './', 

  // 构建配置
  build: {
    outDir: 'dist',          // 输出目录
    assetsDir: 'assets',     // 静态资源目录
    sourcemap: false,      // 不生成 source map（减小体积）
    //minify: 'esbuild',     // 压缩工具（esbuild 比 terser 快 20-40 倍）

rollupOptions: {
      output: {
        // Rolldown 用 advancedChunks 替代 manualChunks
        advancedChunks: {
          groups: [
            { name: 'vue', test: /node_modules\/vue/ },
            { name: 'vue-router', test: /node_modules\/vue-router/ },
            { name: 'echarts', test: /node_modules\/echarts/ },
            { name: 'pinia', test: /node_modules\/pinia/ },
          ],
        },
      },
    },
  },

  // 开发服务器配置
  server: {
    port: 5173,          // 端口号
    open: true,            // 自动打开浏览器
    cors: true,            // 允许跨域
  },
})