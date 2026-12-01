import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import vueDevTools from 'vite-plugin-vue-devtools'
import AutoImport from 'unplugin-auto-import/vite';
import Components from 'unplugin-vue-components/vite';
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
import { visualizer } from 'rollup-plugin-visualizer'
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
    visualizer({
      filename: 'dist/stats.html',  // 生成分析报告
      open: true,                   // 构建完成后自动打开
      gzipSize: true,
      brotliSize: true,
    })            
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
  // 构建配置
  build: {
    target: 'es2015',               // 构建目标，后台管理系统可支持较新浏览器
    outDir: 'dist',                 // 输出目录
    assetsDir: 'assets',            // 静态资源目录
    assetsInlineLimit: 4096,        // 小于 4KB 的图片转为 base64
    minify: 'terser',
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            // Vue 全家桶（含 @vue/* 运行时）
            {
              name: 'vendor-vue',
              test: /[\\/]node_modules[\\/](vue|vue-router|pinia|@vue)[\\/]/,
              priority: 10,
            },
            // Element Plus 及其官方子包
            {
              name: 'vendor-ui',
              test: /[\\/]node_modules[\\/](element-plus|@element-plus)[\\/]/,
              priority: 10,
            },
            // 图表库：echarts + 渲染引擎 zrender
            {
              name: 'vendor-charts',
              test: /[\\/]node_modules[\\/](echarts|zrender)[\\/]/,
              priority: 10,
            },
            // 工具库：lodash-es、dayjs、axios
            {
              name: 'vendor-utils',
              test: /[\\/]node_modules[\\/](lodash-es|dayjs|axios)[\\/]/,
              priority: 10,
            },
            // 兜底：所有其它三方依赖
            {
              name: 'vendor-others',
              test: /[\\/]node_modules[\\/]/,
              priority: 1,
            },
          ],
        },
      },
    },
  },  
})
