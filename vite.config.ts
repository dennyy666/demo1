import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import vueDevTools from 'vite-plugin-vue-devtools'
import AutoImport from 'unplugin-auto-import/vite';
import Components from 'unplugin-vue-components/vite';
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
// https://vite.dev/config/
export default defineConfig({
  envDir: './env',  // 指定环境变量目录  
  plugins: [
    vue(),
    vueJsx(),
    vueDevTools(),
    AutoImport({
      //  Vue相关API自动引入
      imports: ['vue', 'vue-router', 'pinia'],
      // 生成类型声明文件，让 TypeScript 能够识别
      dts: 'src/types/auto-import.d.ts'
    }),
    Components({
      // ⑧ UI组件/自定义组件自动注册
      dirs: ['src/components'],
      resolvers: [ElementPlusResolver()],      
      dts: 'src/types/components.d.ts'
    }),        
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  // 开发服务器配置
  server: {
    port: 1234,              // 开发服务器端口
    open: false,              // 自动打开浏览器
    host: '0.0.0.0',       // 监听所有地址，可用于局域网访问
    strictPort: false,    // 端口占用时尝试下一个可用端口
    cors: true,              // 允许跨域请求
  },  
})
