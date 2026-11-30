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
})
